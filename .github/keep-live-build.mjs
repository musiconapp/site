/**
 * Adds to a new build the hashed files of the build it replaces, the one live on the site
 * (music-deploy.md › What a deploy keeps). Pages lets a cache keep a page for 10 minutes, so for
 * that long after a deploy a cached page of the live build still loads its scripts and style
 * sheets. Each deploy then replaces gh-pages with the new build and these files, so the files of
 * older builds go.
 *
 * The live build's hashed files are the files under `assets/` of <live-dir> that its pages name,
 * and those that the files they name name in turn: an entry script names its chunks, a chunk the
 * chunks it loads, a style sheet its fonts. A file the new build has too stays as the build has it.
 * The live pages and the other files outside `assets/` are not added: the new build has its own.
 *
 * It runs in musicon's deploy to pre.musicon.app and in musiconapp/site's publish workflow, which
 * has no node_modules, so it uses Node's own modules only.
 *
 * Usage: node keep-live-build.mjs <live-dir> <build-dir>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** The folder of the build's hashed files. */
const HASHED_DIR = 'assets';
/** The files that name others: pages, scripts and style sheets. */
const NAMING_FILE = /\.(html|js|mjs|css)$/;

/** The script was run without what it reads. */
export class KeepUsageError extends Error
{
    name = 'KeepUsageError';
}

/** The files in `dir`, as paths with `/`. Names that start with a dot, git's and Pages', are left out. */
function filesIn(dir)
{
    return fs.readdirSync(dir, { recursive: true })
        .map((file) => file.split(path.sep).join('/'))
        .filter((file) => !file.split('/').some((part) => part.startsWith('.')))
        .filter((file) => fs.statSync(path.join(dir, file)).isFile())
        .sort();
}

/** Whether `file` is one of the build's hashed files. */
function isHashed(file)
{
    return file.startsWith(`${HASHED_DIR}/`);
}

/**
 * The hashed files of the build live in `liveDir`: those its pages and unhashed scripts name, and
 * those the named ones name in turn. Older builds' files are named by none of them.
 */
export function liveHashedFiles(liveDir)
{
    const files = filesIn(liveDir);
    const hashed = files.filter(isHashed);
    const kept = new Set();
    let naming = files.filter((file) => !isHashed(file) && NAMING_FILE.test(file));
    while (naming.length)
    {
        const texts = naming.map((file) => fs.readFileSync(path.join(liveDir, file), 'utf8'));
        naming = [];
        for (const file of hashed)
        {
            if (kept.has(file) || !texts.some((text) => text.includes(path.posix.basename(file)))) continue;
            kept.add(file);
            if (NAMING_FILE.test(file)) naming.push(file);
        }
    }
    return [...kept].sort();
}

/**
 * Copies into `buildDir` the live build's hashed files that it doesn't have, and returns them.
 */
export function keepLiveBuild(liveDir, buildDir)
{
    const added = liveHashedFiles(liveDir).filter((file) => !fs.existsSync(path.join(buildDir, file)));
    for (const file of added)
    {
        fs.mkdirSync(path.dirname(path.join(buildDir, file)), { recursive: true });
        fs.copyFileSync(path.join(liveDir, file), path.join(buildDir, file));
    }
    return added;
}

function main([liveDir, buildDir])
{
    if (!liveDir || !buildDir) throw new KeepUsageError('usage: keep-live-build.mjs <live-dir> <build-dir>');
    const added = keepLiveBuild(liveDir, buildDir);
    process.stdout.write(`Added ${added.length} hashed files of the live build to the new one\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    try
    {
        main(process.argv.slice(2));
    }
    catch (error)
    {
        if (!(error instanceof KeepUsageError)) throw error;
        // GitHub Actions shows an ::error:: line as the run's error
        process.stderr.write(`::error::${error.message}\n`);
        process.exit(1);
    }
}
