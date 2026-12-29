import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Every page is its own HTML file, so each has a real URL (/about/, /services/ …) on any static host.
// To add a page: create <name>/index.html, add the name here, and register it in src/main.jsx.
const PAGES = [
  'about', 'services', 'industries', 'why-us', 'contact',
  'hire-talent', 'executive-search', 'partner-with-us', 'careers',
]
const file = (path) => fileURLToPath(new URL(path, import.meta.url))

// Head tags common to all pages; replaces <!-- shared-head --> in each HTML file.
const SHARED_HEAD = `<link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#03347f" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="/brand/source-trace-logo-og.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Montserrat:wght@500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />`

const sharedHead = {
  name: 'shared-head',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!-- shared-head -->', SHARED_HEAD) },
}

export default defineConfig({
  appType: 'mpa',
  plugins: [sharedHead, react(), tailwindcss()],
  base: '/source-trace/',
  build: {
    rollupOptions: {
      input: Object.fromEntries([
        ['home', file('./index.html')],
        ...PAGES.map((p) => [p, file(`./${p}/index.html`)]),
      ]),
    },
  },
})
