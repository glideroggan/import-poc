import * as fs from 'fs';

export function htmlUpdaterPlugin(options = {}) {
    const { indexName = 'index.html' } = options;

    return {
        name: 'html-updater',
        setup(build) {
            build.onEnd(result => {
                if (result.errors.length > 0) return;

                const distDir = build.initialOptions.outdir || 'dist';
                const htmlPath = `${distDir}/${indexName}`;

                if (!fs.existsSync(htmlPath)) return;

                let html = fs.readFileSync(htmlPath, 'utf-8');

                // Update script and link tags with hashed names
                // This is a basic implementation; you may need to enhance it
                const outputs = result.metafile.outputs;
                for (const [outputPath, info] of Object.entries(outputs)) {
                    if (outputPath.endsWith('.js')) {
                        const relativePath = outputPath.replace(distDir + '/', '');
                        html = html.replace(/<script[^>]*src="[^"]*\.js"[^>]*><\/script>/, `<script type="module" src="${relativePath}"></script>`);
                    }
                    if (outputPath.endsWith('.css')) {
                        const relativePath = outputPath.replace(distDir + '/', '');
                        html = html.replace(/<link[^>]*href="[^"]*\.css"[^>]*>/, `<link rel="stylesheet" href="${relativePath}">`);
                    }
                }

                fs.writeFileSync(htmlPath, html);
            });
        }
    };
}
