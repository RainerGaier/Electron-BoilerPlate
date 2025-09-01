#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const [,, appName = 'MyElectronApp', destDir = appName, remoteUrl] = process.argv;

const cwd = process.cwd();               // run from boilerplate root
const src = cwd;
const dst = path.resolve(cwd, '..', destDir);

const REPLACEMENTS = {
  '__APP_NAME__': appName,
  '__DESCRIPTION__': `${appName} desktop app built with Electron + Vite + React + TS`,
  '__PROD_NAME__': appName
};

const SKIP = new Set(['.git', 'node_modules', 'dist']);

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const srcPath = path.join(from, entry.name);
    const dstPath = path.join(to, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, dstPath);
    } else {
      copyFileWithReplacements(srcPath, dstPath);
    }
  }
}

function copyFileWithReplacements(srcPath, dstPath) {
  const base = path.basename(srcPath);

  // ✅ Special handling for README files
  if (base === 'README.scaffold.md') {
    // Rename scaffold template → README.md
    dstPath = path.join(path.dirname(dstPath), 'README.md');
  }
  if (base === 'README.md') {
    // Skip the boilerplate's own README
    return;
  }

  const isText = /\.(json|ts|tsx|js|cjs|mjs|md|html|css|ya?ml|gitignore|gitattributes|config|tsconfig|txt)$/i.test(base);

  if (isText) {
    let txt = fs.readFileSync(srcPath, 'utf8');
    for (const [k, v] of Object.entries(REPLACEMENTS)) {
      txt = txt.split(k).join(v);
    }
    fs.mkdirSync(path.dirname(dstPath), { recursive: true });
    fs.writeFileSync(dstPath, txt);
  } else {
    fs.mkdirSync(path.dirname(dstPath), { recursive: true });
    fs.copyFileSync(srcPath, dstPath);
  }
}


function ensureGitignore(projectRoot) {
  const gi = path.join(projectRoot, '.gitignore');
  if (fs.existsSync(gi)) return;
  fs.writeFileSync(gi, [
    'node_modules',
    'dist',
    '.DS_Store',
    'Thumbs.db',
    '.vite',
    '.idea',
    '.vscode',
    '*.log',
    'npm-debug.log*',
    'yarn-debug.log*',
    'yarn-error.log*',
    'pnpm-debug.log*'
  ].join('\n'));
}

function initGit(projectRoot) {
  execSync('git init -b main', { stdio: 'inherit', cwd: projectRoot });
  ensureGitignore(projectRoot);
  execSync('git add .', { stdio: 'inherit', cwd: projectRoot });
  execSync('git commit -m "chore: initial commit from boilerplate"', { stdio: 'inherit', cwd: projectRoot });
}

function addRemote(projectRoot, url) {
  try {
    execSync(`git remote add origin ${url}`, { stdio: 'inherit', cwd: projectRoot });
  } catch (e) {
    console.warn('⚠️  Could not add remote (skipping):', e.message);
  }
}

if (fs.existsSync(dst)) {
  console.error(`Destination "${destDir}" already exists. Choose another name.`);
  process.exit(1);
}

// ✅ Copy only contents of boilerplate root
for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
  if (SKIP.has(entry.name)) continue;
  const srcPath = path.join(src, entry.name);
  const dstPath = path.join(dst, entry.name);

  if (entry.isDirectory()) {
    copyDir(srcPath, dstPath);
  } else {
    copyFileWithReplacements(srcPath, dstPath);
  }
}

try { fs.rmSync(path.join(dst, '.git'), { recursive: true, force: true }); } catch {}

initGit(dst);
if (remoteUrl) addRemote(dst, remoteUrl);

console.log(`\n✔ Created ${destDir}`);
console.log('Next steps:');
console.log(`  cd ${destDir}`);
console.log('  npm install');
console.log('  npm run dev');
if (remoteUrl) console.log('  # (Optional) git push -u origin main');
