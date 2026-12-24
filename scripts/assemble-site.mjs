/**
 * Assembles the deployable site into dist/.
 *
 * The site is hand-written static HTML with no build step. This copies every
 * page and asset into dist/, skipping build machinery and source that is never
 * served.
 *
 * The homepage was previously the React/Vite app in smoothui-lab/, laid on top
 * of the static site. It no longer is: index.html is the static Bylda OS
 * landing page, so nothing is overlaid on top of it. The app source stays in
 * the repo but is not part of the deployed site.
 */
import { cp, rm, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'dist')

/**
 * Build machinery and source — never served.
 *
 * `legacy/` holds the pages from the previous positioning (an AI automation
 * platform for founders and local businesses). They are kept in the repo for
 * reference but deliberately not deployed: serving them would compete with the
 * AI Sales Operating System pages for the same queries. Their old URLs are
 * 301'd to the closest live page in vercel.json.
 */
const EXCLUDE = new Set([
  '.git',
  '.github',
  '.gitignore',
  'node_modules',
  'dist',
  'scripts',
  // Serverless functions. Vercel picks these up from the project root, so
  // copying them into dist/ would only serve the source as a static file.
  'api',
  'smoothui-lab',
  // The Vite app is built separately (see the build script) and copied in below.
  'web',
  'reference',
  'audit',
  'reports',
  'legacy',
  'maintenance',
  'package.json',
  'package-lock.json',
  'vercel.json',
  'DESIGN-SPEC.md',
  'redesign-specs.md',
  'WAITLIST-SETUP.md',
  'SEO-STRATEGY.md',
])

await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

const entries = await readdir(root, { withFileTypes: true })
let copied = 0
for (const entry of entries) {
  if (EXCLUDE.has(entry.name)) continue
  await cp(join(root, entry.name), join(out, entry.name), { recursive: true })
  copied++
}

console.log(`[assemble] ${copied} entries -> dist/`)

/**
 * The homepage is the React app in web/, prerendered to static HTML. Its build
 * is laid over the site root: dist/index.html, dist/assets/ and its brand
 * images. The previous static homepage lives in legacy/index-static.html.
 * Fail the build rather than ship a site without a homepage.
 */
const webDist = join(root, 'web', 'dist')
await cp(webDist, out, { recursive: true })
console.log('[assemble] web/dist -> dist/ (homepage)')

// Put the campaign homepage, page system and guides over the existing routes.
await import('./guides.mjs')

// Both the Studio pages and the older marketing pages can be an entry point.
// Load before form scripts so each page shares the same tab's visit context.
const attributionScript = '<script src="/waitlist-attribution.js"></script>'
for (const entry of await readdir(out, { recursive: true })) {
  if (!entry.endsWith('.html')) continue
  const file = join(out, entry)
  const html = await readFile(file, 'utf8')
  if (/<head(?:\s[^>]*)?>/i.test(html)) {
    await writeFile(file, html.replace(/<head(?:\s[^>]*)?>/i, head => head + '\n' + attributionScript))
  }
}
