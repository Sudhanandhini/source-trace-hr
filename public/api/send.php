<?php
// Receives every form on the site and emails it. Settings come from .env (see .env.example).
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';

ini_set('display_errors', '0');

const MAX_PDF = 5 * 1024 * 1024;
const MAX_SENDS = 10;          // per visitor...
const SEND_WINDOW = 600;       // ...in this many seconds

// Fields of each form: key => label in the email. Keep in step with FORMS in src/components/EnquiryForm.jsx.
const CONTACT_FIELDS = ['name' => 'Name', 'company' => 'Company', 'email' => 'Email', 'phone' => 'Phone'];
const FORMS = [
    'general' => ['Enquiry', ['service' => 'Service'] + CONTACT_FIELDS + ['message' => 'Message']],
    'hire' => ['Hiring requirement', ['service' => 'Service'] + CONTACT_FIELDS + ['role' => 'Role(s) to fill', 'positions' => 'Number of positions', 'industry' => 'Industry', 'location' => 'Job location', 'message' => 'Requirement details']],
    'executive' => ['Executive search', CONTACT_FIELDS + ['designation' => 'Designation', 'role' => 'Position to fill', 'industry' => 'Industry', 'location' => 'Job location', 'message' => 'About the mandate']],
    'partner' => ['Partnership enquiry', CONTACT_FIELDS + ['partnership' => 'Type of partnership', 'industry' => 'Industry', 'message' => 'Message']],
    'resume' => ['Resume', ['name' => 'Full name', 'email' => 'Email', 'phone' => 'Phone', 'experience' => 'Experience', 'industry' => 'Preferred industry', 'location' => 'Preferred location', 'role' => 'Role looking for']],
];

function reply(int $status, array $data): void
{
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

// Reads .env from this folder (the build puts it here), or else from the folders above the web root.
function loadEnv(): array
{
    $root = realpath($_SERVER['DOCUMENT_ROOT']) ?: '';
    foreach ([__DIR__, dirname($root), dirname($root, 2), dirname($root, 3)] as $dir) {
        $lines = @file("$dir/.env", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!$lines) continue;
        $env = [];
        foreach ($lines as $line) {
            if (preg_match('/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/', $line, $m)) $env[$m[1]] = trim($m[2], "\"'");
        }
        if (isset($env['SMTP_HOST'])) return $env;
    }
    throw new RuntimeException('.env with SMTP_HOST not found');
}

function tooManySends(): bool
{
    $file = sys_get_temp_dir() . '/st-form-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $recent = array_filter(explode(',', (string) @file_get_contents($file)), fn ($t) => (int) $t > time() - SEND_WINDOW);
    if (count($recent) >= MAX_SENDS) return true;
    @file_put_contents($file, implode(',', [...$recent, time()]), LOCK_EX);
    return false;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['error' => 'Method not allowed']);
if (!$_POST && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) reply(413, ['errors' => ['resume' => 'Your PDF must be 5 MB or smaller']]);
if (!empty($_POST['website'])) reply(200, ['ok' => true]); // hidden field: only bots fill it in

$kind = $_POST['kind'] ?? '';
if (!is_string($kind) || !isset(FORMS[$kind])) reply(400, ['error' => 'Unknown form']);
[$title, $fields] = FORMS[$kind];

$data = $errors = [];
foreach ($fields as $key => $label) {
    $value = $_POST[$key] ?? '';
    $value = is_string($value) ? trim($value) : '';
    if ($key !== 'message') $value = (string) preg_replace('/\s+/u', ' ', $value);
    $ok = match ($key) {
        'name' => preg_match("/^(?=.*\\p{L})[\\p{L}\\p{M}\\s.'’-]+$/u", $value) === 1,
        'email' => filter_var($value, FILTER_VALIDATE_EMAIL) !== false,
        'phone' => preg_match('/^\d{10}$/D', $value) === 1,
        default => $value !== '',
    };
    if (!$ok || mb_strlen($value) > ($key === 'message' ? 1000 : 150)) $errors[$key] = "Please check: $label";
    $data[$key] = $value;
}

$pdf = null;
if ($kind === 'resume') {
    $pdf = $_FILES['resume'] ?? null;
    $code = is_array($pdf) && is_int($pdf['error']) ? $pdf['error'] : UPLOAD_ERR_NO_FILE;
    if ($code === UPLOAD_ERR_INI_SIZE || $code === UPLOAD_ERR_FORM_SIZE || ($code === UPLOAD_ERR_OK && $pdf['size'] > MAX_PDF)) {
        $errors['resume'] = 'Your PDF must be 5 MB or smaller';
    } elseif ($code !== UPLOAD_ERR_OK) {
        $errors['resume'] = 'Choose your resume as a PDF';
    } elseif (!preg_match('/\.pdf$/iD', $pdf['name']) || file_get_contents($pdf['tmp_name'], false, null, 0, 5) !== '%PDF-') {
        $errors['resume'] = 'Only PDF files are accepted';
    }
}
if ($errors) reply(422, ['errors' => $errors]);
if (tooManySends()) reply(429, ['error' => 'Too many messages sent. Please try again in a few minutes.']);

try {
    $env = loadEnv();
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $env['SMTP_HOST'];
    $mail->Port = (int) ($env['SMTP_PORT'] ?? 587);
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = $mail->Port === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Username = $env['SMTP_USER'];
    $mail->Password = str_replace(' ', '', $env['SMTP_PASS']); // Google shows app passwords with spaces
    $mail->Timeout = 20;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($env['SMTP_USER'], $env['MAIL_FROM_NAME'] ?? 'Website');
    foreach (explode(',', $env['MAIL_TO']) as $to) $mail->addAddress(trim($to));
    $mail->addReplyTo($data['email'], $data['name']);
    $mail->Subject = implode(' – ', array_filter([$title, $data['role'] ?? $data['service'] ?? '', $data['company'] ?? $data['name']]));
    $mail->Body = implode("\n", array_map(fn ($k) => $fields[$k] . ': ' . $data[$k], array_keys($fields)));
    if ($pdf) $mail->addAttachment($pdf['tmp_name'], basename($pdf['name']), PHPMailer::ENCODING_BASE64, 'application/pdf');
    $mail->send();
} catch (Throwable $e) {
    error_log('Form email failed: ' . $e->getMessage());
    reply(500, ['error' => 'Your message could not be sent.']);
}
reply(200, ['ok' => true]);
