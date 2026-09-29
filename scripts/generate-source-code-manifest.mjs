import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {githubToken, sourceCodeConfig} from '../source-code.config.mjs';

const outputPath = join(process.cwd(), 'src', 'generated', 'source-code-manifest.json');
const {
  repositoryOwner,
  repositoryName,
  repositoryBranch,
  classes,
} = sourceCodeConfig;

function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}

function githubUrl(path) {
  return `https://github.com/${encodeURIComponent(repositoryOwner)}/${encodeURIComponent(repositoryName)}/tree/${encodeURIComponent(repositoryBranch)}/${encodePath(path)}`;
}

async function fetchRepositoryTree() {
  const response = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(repositoryOwner)}/${encodeURIComponent(repositoryName)}/git/trees/${encodeURIComponent(repositoryBranch)}?recursive=1`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        ...(githubToken
          ? {Authorization: `Bearer ${githubToken}`}
          : {}),
        'X-GitHub-Api-Version': '2022-11-28',
      },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} while reading the repository tree`);
  }

  const tree = await response.json();
  if (!Array.isArray(tree.tree)) {
    throw new Error('Expected a repository tree response from GitHub');
  }

  return tree.tree;
}

async function generateManifest() {
  if (!repositoryOwner || !repositoryName) {
    console.warn(
      'Source code repository is not configured; generating an empty source-code manifest.',
    );
    return {};
  }

  const manifest = {};
  const repositoryTree = await fetchRepositoryTree();

  for (const className of classes) {
    const weekNames = new Set();
    const classPrefix = `${className}/`;

    for (const entry of repositoryTree) {
      if (
        entry.type !== 'blob' ||
        entry.path.endsWith('/.gitkeep') ||
        !entry.path.startsWith(classPrefix)
      ) {
        continue;
      }

      const weekName = entry.path.slice(classPrefix.length).split('/')[0];
      if (/^week\d+$/.test(weekName) && entry.path.includes('/')) {
        weekNames.add(weekName);
      }
    }

    for (const weekName of weekNames) {
      const weekPath = `${className}/${weekName}`;
      manifest[weekName] ??= {};
      manifest[weekName][className] = githubUrl(weekPath);
    }
  }

  return manifest;
}

try {
  const manifest = await generateManifest();
  await mkdir(join(process.cwd(), 'src', 'generated'), {recursive: true});
  await writeFile(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Generated source-code manifest at ${outputPath}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}