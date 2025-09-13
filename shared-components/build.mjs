import esbuild from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname)
const src = resolve(root, 'src')
const outdir = resolve(root, 'dist')

const entries = {
  'index': resolve(src, 'index.ts'),
  'entry-react': resolve(src, 'entry-react.ts'),
  'entry-angular': resolve(src, 'entry-angular.ts'),
  'entry-modal': resolve(src, 'entry-modal.ts'),
}

if (!existsSync(outdir)) {
  mkdirSync(outdir, { recursive: true })
}

const common = {
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  sourcemap: process.argv.includes('--sourcemap') || process.argv.includes('--watch'),
  outdir,
  treeShaking: true,
  external: [],
  logLevel: 'info'
}

const ctx = await esbuild.context({
  entryPoints: entries,
  ...common
})

const watch = process.argv.includes('--watch')
if (watch) {
  await ctx.watch()
  console.log('[shared-components] esbuild watching...')
} else {
  await ctx.rebuild()
  await ctx.dispose()
}
