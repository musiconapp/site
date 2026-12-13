/**
 * Checks that musicon.app serves the build just published to it, and has Pages deploy it once more
 * when it doesn't (music-deploy.md › Checking musicon.app). On 2026-12-13 Pages served several files
 * of a deploy empty, with status 200, some only when asked for compressed, though the build it was
 * given was whole. A new deploy of the same commit served them right.
 *
 * It waits for Pages' deployment of <commit>, then fetches every file of <build-dir> from
 * <site-url>, compressed and not, and compares the bytes with the build's. A file can take a few
 * minutes to come right after a deploy, so a wrong one is fetched again until it matches or the
 * wait runs out. A failed deploy, or a file still wrong, gets one new Pages build of the same
 * commit and the same check; still wrong then, the script exits 1.
 *
 * It runs in musiconapp/site's publish workflow, which has no node_modules, so it uses Node's own
 * modules only. GitHub's API takes GITHUB_TOKEN, with deployments: read and pages: write, for the
 * repository in GITHUB_REPOSITORY.
 *
 * Usage: node check-site.mjs <build-dir> <site-url> <commit>
 */
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

/** How long a wrong file may take to come right after a deploy, before Pages deploys it again. */
export const SETTLE_MS = 5 * 60_000;
/**
 * The same, after Pages' second deploy. Pages lets a cache keep a file for 10 minutes, so a file
 * still wrong past that isn't a copy left from before the deploy.
 */
export const LAST_SETTLE_MS = 11 * 60_000;
/** How long Pages may take to deploy, as long as actions/deploy-pages waits by default. */
export const DEPLOY_TIMEOUT_MS = 10 * 60_000;
/** How long to wait between two looks at the deploy, or at the files still wrong. */
export const POLL_MS = 15_000;

/** Browsers ask for gzip, and Pages' cache keeps that copy of a file apart from the plain one. */
const ENCODINGS = ['gzip', 'identity'];
/** How many files are fetched at once. */
const FETCHES_AT_ONCE = 8;
/** GitHub's deployment states that end a deploy. `inactive` means a later deployment took its place. */
const DEPLOY_ENDS = ['success', 'failure', 'error', 'inactive'];

/** The script was run without what it checks. */
export class CheckUsageError extends Error
{
    name = 'CheckUsageError';
}

/** The site still serves a file wrong, or Pages couldn't deploy it, after the second deploy. */
export class SiteCheckError extends Error
{
    name = 'SiteCheckError';
}

/** GitHub's API answered with an error. */
export class GitHubApiError extends Error
{
    name = 'GitHubApiError';
}

/**
 * The site's files in `buildDir`, as paths with `/`. Names that start with a dot, such as
 * `.nojekyll`, are Pages' settings, not the site's.
 */
export function siteFiles(buildDir)
{
    return fs.readdirSync(buildDir, { recursive: true })
        .map((file) => file.split(path.sep).join('/'))
        .filter((file) => !file.split('/').some((part) => part.startsWith('.')))
        .filter((file) => fs.statSync(path.join(buildDir, file)).isFile())
        .sort();
}

/** Where the pages link `file`: an `index.html` at its folder's address, as `/privacy/`. */
export function addressOf(file)
{
    return file === 'index.html' || file.endsWith('/index.html') ? file.slice(0, -'index.html'.length) : file;
}

/** What is wrong with `served`, or `undefined` when it holds the build's bytes, `built`. */
function faultOf(served, built)
{
    if (served.status !== 200) return `status ${served.status}`;
    if (served.body.length !== built.length) return `${served.body.length} bytes served, ${built.length} in the build`;
    return served.body.equals(built) ? undefined : 'other bytes';
}

/** What `siteUrl` serves for `file` when asked with `encoding`, its body unpacked. */
async function fetchFile(fetch, siteUrl, file, encoding)
{
    try
    {
        const response = await fetch(new URL(addressOf(file), siteUrl), { headers: { 'Accept-Encoding': encoding } });
        return { status: response.status, body: Buffer.from(await response.arrayBuffer()) };
    }
    catch (error)
    {
        // fetch fails with a TypeError when no answer comes, which is a fault like a wrong one
        if (!(error instanceof TypeError)) throw error;
        return { status: `none (${error.cause?.code ?? error.message})`, body: Buffer.alloc(0) };
    }
}

/** Runs `task` on each of `items`, a few at a time, and returns the results in their order. */
async function inTurns(items, task)
{
    const results = [];
    for (let start = 0; start < items.length; start += FETCHES_AT_ONCE)
    {
        results.push(...await Promise.all(items.slice(start, start + FETCHES_AT_ONCE).map(task)));
    }
    return results;
}

/**
 * Fetches each of `files` with each encoding, and again those served wrong, until all match the
 * build or `settleMs` has passed. Returns the faults left: `{ file, encoding, fault }`.
 */
export async function findFaults({ files, buildDir, siteUrl, fetch, clock, settleMs })
{
    const until = clock.now() + settleMs;
    let pending = files.flatMap((file) => ENCODINGS.map((encoding) => ({ file, encoding })));
    for (;;)
    {
        const checked = await inTurns(pending, async ({ file, encoding }) =>
        {
            const served = await fetchFile(fetch, siteUrl, file, encoding);
            return { file, encoding, fault: faultOf(served, fs.readFileSync(path.join(buildDir, file))) };
        });
        pending = checked.filter((check) => check.fault);
        if (!pending.length || clock.now() >= until) return pending;
        await clock.sleep(POLL_MS);
    }
}

/**
 * Waits for Pages' newest deployment of `commit` that is newer than `after`, and returns its id
 * and how it ended: one of DEPLOY_ENDS, or `timed out`.
 */
export async function waitForDeploy(github, commit, { after = 0, clock })
{
    const until = clock.now() + DEPLOY_TIMEOUT_MS;
    for (;;)
    {
        const deployment = await github.newestDeployment(commit);
        if (deployment && deployment.id > after && DEPLOY_ENDS.includes(deployment.state)) return deployment;
        if (clock.now() >= until) return { id: deployment?.id ?? after, state: 'timed out' };
        await clock.sleep(POLL_MS);
    }
}

/** One line a fault, for the run's log. */
function describe(faults)
{
    return faults.map(({ file, encoding, fault }) => `  /${addressOf(file)} (${encoding}): ${fault}`).join('\n');
}

/**
 * Checks the site after Pages deploys `commit`, and has Pages deploy it once more when the deploy
 * failed or a file is still wrong. Returns whether it deployed again, or that a later deployment
 * took the place of this one, whose own run checks it. Throws SiteCheckError when the second deploy
 * fails too.
 */
export async function checkSite({ github, fetch, buildDir, siteUrl, commit, clock, log })
{
    const files = siteFiles(buildDir);
    const check = async (settleMs) => findFaults({ files, buildDir, siteUrl, fetch, clock, settleMs });

    const first = await waitForDeploy(github, commit, { clock });
    if (first.state === 'inactive') return { outcome: 'replaced' };
    if (first.state === 'success')
    {
        const faults = await check(SETTLE_MS);
        if (!faults.length)
        {
            log(`${siteUrl} serves all ${files.length} files of the build, compressed and not`);
            return { outcome: 'passed' };
        }
        log(`Still wrong ${SETTLE_MS / 60_000} minutes after the deploy:\n${describe(faults)}`);
    }
    else
    {
        log(`Pages' deploy of ${commit} ended in ${first.state}`);
    }

    log('Asking Pages to deploy it again');
    await github.requestBuild();
    const second = await waitForDeploy(github, commit, { after: first.id, clock });
    if (second.state === 'inactive') return { outcome: 'replaced' };
    if (second.state !== 'success') throw new SiteCheckError(`Pages' second deploy of ${commit} ended in ${second.state}`);
    const faults = await check(LAST_SETTLE_MS);
    if (faults.length)
    {
        throw new SiteCheckError(`${siteUrl} still serves these wrong after a second deploy:\n${describe(faults)}`);
    }
    log(`After the second deploy, ${siteUrl} serves all ${files.length} files of the build, compressed and not`);
    return { outcome: 'redeployed' };
}

/** The calls to GitHub's API that the check makes, for `repository`, as `owner/name`. */
export function gitHubApi({ token, repository, apiUrl = 'https://api.github.com', fetch })
{
    const call = async (method, route) =>
    {
        const response = await fetch(`${apiUrl}/repos/${repository}${route}`, {
            method,
            headers: {
                Accept: 'application/vnd.github+json',
                Authorization: `Bearer ${token}`,
                'X-GitHub-Api-Version': '2022-11-28',
            },
        });
        if (!response.ok) throw new GitHubApiError(`${method} ${route}: ${response.status} ${await response.text()}`);
        return response.json();
    };
    return {
        /** Pages' newest deployment of `commit`, with its latest state, or `undefined` before there is one. */
        async newestDeployment(commit)
        {
            const [deployment] = await call('GET', `/deployments?environment=github-pages&sha=${commit}&per_page=1`);
            if (!deployment) return undefined;
            const [status] = await call('GET', `/deployments/${deployment.id}/statuses?per_page=1`);
            return { id: deployment.id, state: status?.state ?? 'waiting' };
        },
        /** Asks Pages to build and deploy the latest commit of its branch again. */
        async requestBuild()
        {
            await call('POST', '/pages/builds');
        },
    };
}

async function main([buildDir, siteUrl, commit])
{
    if (!buildDir || !siteUrl || !commit) throw new CheckUsageError('usage: check-site.mjs <build-dir> <site-url> <commit>');
    const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, GITHUB_API_URL: apiUrl } = process.env;
    if (!token || !repository) throw new CheckUsageError('GITHUB_TOKEN and GITHUB_REPOSITORY must be set');
    const fetchAny = (url, init) => fetch(url, init);
    const { outcome } = await checkSite({
        github: gitHubApi({ token, repository, apiUrl, fetch: fetchAny }),
        fetch: fetchAny,
        buildDir,
        siteUrl,
        commit,
        clock: { now: () => Date.now(), sleep },
        log: (line) => process.stdout.write(`${line}\n`),
    });
    if (outcome === 'replaced') process.stdout.write(`::notice::A later deployment replaced ${commit}'s, and its own run checks it\n`);
    // GitHub Actions shows a ::warning:: line on the run's summary, so a deploy that needed a second try is seen
    if (outcome === 'redeployed') process.stdout.write('::warning::Pages deployed the build twice: the first deploy served it wrong\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    try
    {
        await main(process.argv.slice(2));
    }
    catch (error)
    {
        if (![CheckUsageError, SiteCheckError, GitHubApiError].some((type) => error instanceof type)) throw error;
        // GitHub Actions shows an ::error:: line as the run's error
        process.stderr.write(`::error::${error.message.replaceAll('\n', '%0A')}\n`);
        process.exit(1);
    }
}
