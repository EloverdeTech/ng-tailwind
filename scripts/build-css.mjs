import { spawnSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PurgeCSS } from 'purgecss';

import config from '../css-build.config.cjs';

const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [
    require.resolve('tailwindcss/lib/cli.js'),
    '-i', config.sourceCSS, '-c', config.configJS, '-o', config.outputCSS,
], { stdio: 'inherit' });

if (result.error) {
    throw result.error;
}
if (result.status !== 0) {
    process.exit(result.status || 1);
}

if (process.argv.includes('--purge') || config.purge) {
    const [purged] = await new PurgeCSS().purge({
        content: [
            ...config.content,
            ...config.extensions.map(extension => path.resolve(`src/**/*${extension}`)),
        ],
        css: [{ raw: await readFile(config.outputCSS, 'utf8') }],
        defaultExtractor: content => content.match(/[A-Za-z0-9_-]+/g) || [],
        extractors: [{
            extractor: content => content.match(/[A-Za-z0-9-_://]+/g) || [],
            extensions: config.extensions.map(extension => extension.slice(1)),
        }],
        safelist: {
            standard: [...config.whitelist, ...config.whitelistPatterns, /^:/],
            deep: config.whitelistPatternsChildren,
        },
        keyframes: config.keyframes,
        fontFace: config.fontFace,
    });
    await writeFile(config.outputCSS, purged.css
        .replace(/\/\*[\s\S]+?\*\//g, '')
        .replace(/(\n)\1+/g, '\n\n')
        .trim());
    console.log(`CSS purged: ${config.outputCSS}`);
}
