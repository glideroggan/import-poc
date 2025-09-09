import * as fs from 'fs';
import * as build from 'esbuild';
import { copy } from 'esbuild-plugin-copy';
import { htmlUpdaterPlugin } from "./plugins/copy-with-hash.mjs";

const env = "'local'"

const context = await build.context({
    entryPoints: [
        'src/index.ts'
    ],
    entryNames: '[name]-[hash]',
    assetNames: 'assets/[name]-[hash]',
    bundle: true,
    splitting: false,
    sourcemap: true,
    outdir: 'dist',
    logLevel: 'info',
    metafile: true,
    minify: true,
    loader: {
        '.html': 'text',
        '.svg': 'file',
        '.eot': 'file',
        '.ttf': 'file',
        '.woff': 'file',
        '.woff2': 'file',
    },
    external: [
        '@microsoft/fast-element',
        'widget-wrapper'
    ],
    format: 'esm',
    define: {
        'process.env.ENV': env,
    },
    plugins: [htmlUpdaterPlugin({indexName: 'index.html'}),
        copy({
            assets: [
                {
                    from: ['./src/assets/**/*'],
                    to: ['./assets'],
                }
                ,
                { from: ['./src/index.html'], to: ['./'] },
                { from: ['./src/manifests/**/*'], to: ['./manifests'] },
                { from: ['./src/mfes/**/*'], to: ['./mfes'] },
            ],
            watch: true,
        }),
    ],
});

const result = await context.rebuild()
fs.writeFileSync('dist/meta.json', JSON.stringify(result.metafile, null, 2))
await context.watch()
const serveResults = await context.serve({
    port: 8001,
    servedir: 'dist',
    onRequest: args => {
        console.log(`${args.method} [${args.path}] ${args.status} (${args.timeInMS}ms)`)
    }
})

// wait indefinitely until user press Ctrl+C
const wait = async () => {
    return new Promise(resolve => {
        process.on('SIGINT', () => {
            console.log('Interrupted by user');
            resolve();
        });
    });
}
await wait()
await context.dispose()
