#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACKS_DIR = path.resolve(__dirname, '..', 'packs');

const PACK_DESCRIPTIONS = {
  'industrial-paper': 'mzphx signature — warm paper (#F4F3EF), carbon ink (#141413), signal orange (#FF4D00)',
  'editorial-spine': 'Calm editorial — off-white (#FDFDFC), zinc ink (#18181B), 72ch measure',
  'high-craft-dark': 'Hardware/dev tool — obsidian (#0C0C0E), crisp zinc (#F4F4F5), signal orange (#FF4D00)',
};

function printHelp() {
  console.log(`@mzphx/taste — Anti-slop DESIGN.md & CSS token packs

Usage:
  taste list
  taste init <pack> [--out <dir>] [--force]
  taste --help

Commands:
  list                  List available design packs
  init <pack>           Copy DESIGN.md and tokens.css into target directory (default: cwd)

Options:
  --out <dir>           Output directory (defaults to current working directory)
  --force               Overwrite existing DESIGN.md or tokens.css
  -h, --help            Show this help message`);
}

function getAvailablePacks() {
  if (!fs.existsSync(PACKS_DIR)) {
    return [];
  }
  return fs
    .readdirSync(PACKS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function cmdList() {
  const packs = getAvailablePacks();
  if (packs.length === 0) {
    console.error('Error: no packs found.');
    process.exit(1);
  }
  console.log('Available packs:\n');
  for (const name of packs) {
    const desc = PACK_DESCRIPTIONS[name] ?? '';
    console.log(`  ${name.padEnd(20)} ${desc}`);
  }
}

function parseInitArgs(args) {
  let pack = null;
  let outDir = process.cwd();
  let force = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--out' || arg === '-o') {
      const next = args[i + 1];
      if (!next || next.startsWith('-')) {
        console.error('Error: --out requires a directory path.');
        process.exit(1);
      }
      outDir = path.resolve(process.cwd(), next);
      i++;
    } else if (arg.startsWith('--out=')) {
      const val = arg.slice('--out='.length);
      if (!val) {
        console.error('Error: --out requires a directory path.');
        process.exit(1);
      }
      outDir = path.resolve(process.cwd(), val);
    } else if (arg === '--force' || arg === '-f') {
      force = true;
    } else if (arg.startsWith('-')) {
      console.error(`Error: unknown option "${arg}".`);
      process.exit(1);
    } else if (!pack) {
      pack = arg;
    } else {
      console.error(`Error: unexpected argument "${arg}".`);
      process.exit(1);
    }
  }

  return { pack, outDir, force };
}

function cmdInit(args) {
  const { pack, outDir, force } = parseInitArgs(args);
  const available = getAvailablePacks();

  if (!pack) {
    console.error(`Error: missing <pack> name.\nAvailable: ${available.join(', ')}`);
    process.exit(1);
  }

  if (!available.includes(pack)) {
    console.error(`Error: unknown pack "${pack}".\nAvailable: ${available.join(', ')}`);
    process.exit(1);
  }

  const srcDir = path.join(PACKS_DIR, pack);
  const files = ['DESIGN.md', 'tokens.css'];

  for (const file of files) {
    const srcFile = path.join(srcDir, file);
    if (!fs.existsSync(srcFile)) {
      console.error(`Error: pack "${pack}" is missing ${file}.`);
      process.exit(1);
    }
  }

  fs.mkdirSync(outDir, { recursive: true });

  if (!force) {
    const existing = files.filter((file) => fs.existsSync(path.join(outDir, file)));
    if (existing.length > 0) {
      console.error(
        `Error: target already contains ${existing.join(', ')} in ${outDir}. Pass --force to overwrite.`
      );
      process.exit(1);
    }
  }

  for (const file of files) {
    fs.copyFileSync(path.join(srcDir, file), path.join(outDir, file));
  }

  console.log(`Initialized "${pack}" in ${outDir}:`);
  for (const file of files) {
    console.log(`  + ${file}`);
  }
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === '-h' || command === '--help') {
    printHelp();
    process.exit(0);
  }

  if (command === 'list') {
    cmdList();
    return;
  }

  if (command === 'init') {
    cmdInit(args.slice(1));
    return;
  }

  console.error(`Error: unknown command "${command}". Run "taste --help" for usage.`);
  process.exit(1);
}

main();
