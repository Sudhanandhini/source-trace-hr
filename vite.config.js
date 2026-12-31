import { spawn } from 'node:child_process'
import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Every page is its own HTML file, so each has a real URL (/about/, /services/ …) on any static host.
// To add a page: copy an existing <name>/index.html, add the name here, and register it in src/main.jsx.
const PAGES = [
  'about', 'services', 'industries', 'why-us', 'contact',
  'hire-talent', 'executive-search', 'partner-with-us', 'careers',
]
const file = (path) => fileURLToPath(new URL(path, import.meta.url))

// The forms post to public/api/send.php, so `npm run dev` also starts PHP. One PHP process is kept
// across Vite restarts and stopped when Vite exits.
const PHP_ADDRESS = '127.0.0.1:8090'
const phpServer = () => ({
  name: 'php-server',
  apply: 'serve',
  configureServer({ config }) {
    if (globalThis.phpServer) return
    const php = spawn('php', ['-S', PHP_ADDRESS, '-t', file('./public')], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true })
    globalThis.phpServer = php
    php.on('error', () => config.logger.warn('PHP was not found, so the forms cannot send email. Install PHP and add it to PATH.'))
    php.on('exit', () => { globalThis.phpServer = null })
    php.stderr.on('data', (d) => String(d).split('\n').filter((l) => /Form email failed|Failed to listen/.test(l)).forEach((l) => config.logger.error(l)))
    process.on('exit', () => php.kill())
  },
})

// Puts the email settings into the build as api/.env, where send.php reads them and api/.htaccess blocks
// browsers. The build then contains the email password, so share it only with the server.
const mailSettings = () => ({
  name: 'mail-settings',
  apply: 'build',
  writeBundle({ dir }) {
    if (existsSync(file('./.env'))) copyFileSync(file('./.env'), join(dir, 'api', '.env'))
    else this.warn('.env is missing, so the forms in this build cannot send email. See .env.example.')
  },
})

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwindcss(), phpServer(), mailSettings()],
  base: '/source-trace/',
  server: {
    proxy: {
      '/source-trace/api': { target: `http://${PHP_ADDRESS}`, rewrite: (path) => path.replace('/source-trace', '') },
    },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries([
        ['home', file('./index.html')],
        ...PAGES.map((p) => [p, file(`./${p}/index.html`)]),
      ]),
    },
  },
})
