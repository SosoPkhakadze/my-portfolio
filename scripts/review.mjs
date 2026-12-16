import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { build } from 'vite'

// Produce a private offline review copy. Nothing in this script publishes a site.
const read = (p) => readFileSync(p, 'utf8')
const base64 = (p) => readFileSync(p).toString('base64')
const data = (type, name) => 'data:' + type + ';base64,' + base64('public/' + name)

const types = { mp4: 'video/mp4', vtt: 'text/vtt', jpg: 'image/jpeg', webp: 'image/webp' }
const media = Object.fromEntries(
  readdirSync('public/work').map((file) => [file, data(types[file.split('.').pop()], 'work/' + file)]),
)
// Keep large binary data out of JavaScript compilation. Decode each clip only on demand.
const sources = Object.entries(media)
  .map(
    ([name, uri]) => '<script type="application/octet-stream" id="asset-' + name + '">' + uri + '</script>',
  )
  .join('\n')
const embeddedLoader = `
 const embedded = new Map<string,string>()
 const image = (file:string) => {
   const cached=embedded.get(file)
   if(cached) return cached
   const tag=document.getElementById('asset-'+file)
   if(!tag?.textContent) throw new Error('Missing offline asset '+file)
   const value=tag.textContent
   if(value.startsWith('data:image/')) return value
   const mime=value.slice(5,value.indexOf(';'))
   const bytes=Uint8Array.from(atob(value.slice(value.indexOf(',')+1)),c=>c.charCodeAt(0))
   const url=URL.createObjectURL(new Blob([bytes],{type:mime}))
   embedded.set(file,url)
   return url
 }
`
const pdf = base64('public/Soso-Pkhakadze-Resume.pdf')
const result = await build({
  configFile: false,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  logLevel: 'warn',
  esbuild: { jsx: 'automatic' },
  build: {
    write: false,
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return
        warn(warning)
      },
    },
    copyPublicDir: false,
    lib: { entry: 'src/main.tsx', name: 'PortfolioReview', formats: ['iife'] },
  },
  plugins: [
    {
      name: 'offline-portfolio',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('/src/App.tsx')) {
          return code.replaceAll('BrowserRouter', 'MemoryRouter')
        }
        if (id.endsWith('/src/components/ProductView.tsx')) {
          return code.replace(/^const image = .*$/m, () => embeddedLoader)
        }
        if (id.endsWith('/src/work.ts')) {
          return code.replace(
            /^export const resume = .*$/m,
            () =>
              "export const resume=URL.createObjectURL(new Blob([Uint8Array.from(atob('" +
              pdf +
              "'), c=>c.charCodeAt(0))],{type:'application/pdf'}))",
          )
        }
        if (id.endsWith('/src/index.css')) {
          return code.replace(/\/fonts\/([A-Za-z]+\.woff2)/g, (_, file) =>
            data('font/woff2', 'fonts/' + file),
          )
        }
      },
    },
  ],
})
const outputs = (Array.isArray(result) ? result[0] : result).output
const js = outputs.find((a) => a.type === 'chunk').code
const css = outputs.find((a) => a.fileName.endsWith('.css')).source
const licenses = ['Newsreader', 'DMSans'].map((f) => read('public/fonts/' + f + '-OFL.txt')).join('\n')
const html = read('index.html')
  .replace(/<link rel="preload".*?\/>/g, '')
  .replace('%BASE_URL%mark.svg', data('image/svg+xml', 'mark.svg'))
  .replace(
    /<noscript[\s\S]+?<\/noscript\s*>/,
    '<noscript>Open this local preview with JavaScript enabled.</noscript>',
  )
  .replace('<body>', () => '<body>' + sources)
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(
    /<script type="module".*?<\/script>/,
    () =>
      '<script>' +
      js.replace(/<\/script/gi, '<\\/script') +
      '</script>\n<!--\n' +
      licenses.replaceAll('--', '- -') +
      '\n-->',
  )
if (
  js.includes('process.env') ||
  !js.includes(pdf) ||
  !js.includes('data:image/jpeg;') ||
  !Object.values(media).every((url) => html.includes(url)) ||
  !css.includes('data:font/woff2;') ||
  html.includes('%BASE_URL%')
)
  throw new Error('Missing offline content')
writeFileSync('Soso-Portfolio.html', html)
console.log('Ready for review: Soso-Portfolio.html')
