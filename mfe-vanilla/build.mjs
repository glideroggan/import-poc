import * as esbuild from 'esbuild'

await esbuild.build({
  entryPoints: ['src/main.ts'],
  outfile: 'dist/mfe-vanilla.js',
  bundle: true,
  format: 'esm',
  minify: true,
  sourcemap: false,
  external: ['widget-wrapper', 'mfe-helpers', 'mfe-helpers/modal', 'mfe-helpers/react', 'mfe-helpers/angular'],
})
