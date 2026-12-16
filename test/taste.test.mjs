import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CLI = path.join(ROOT, 'bin', 'taste.mjs');

function runCli(args, cwd = ROOT) {
  return execFileSync(process.execPath, [CLI, ...args], {
    cwd,
    encoding: 'utf8',
  });
}

function runCliExpectFail(args, cwd = ROOT) {
  try {
    execFileSync(process.execPath, [CLI, ...args], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    assert.fail(`Expected CLI to fail for args: ${args.join(' ')}`);
  } catch (err) {
    return {
      status: err.status,
      stderr: err.stderr?.toString() ?? '',
      stdout: err.stdout?.toString() ?? '',
    };
  }
}

describe('@mzphx/taste package structure', () => {
  it('package.json matches brief specification with zero dependencies', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    assert.equal(pkg.name, '@mzphx/taste');
    assert.equal(pkg.version, '0.1.0');
    assert.equal(pkg.type, 'module');
    assert.equal(pkg.bin?.taste, './bin/taste.mjs');
    assert.equal(pkg.scripts?.test, 'node --test');
    assert.equal(pkg.dependencies, undefined);
    assert.equal(pkg.devDependencies, undefined);
  });

  it('includes SKILL.md and bilingual README.md (EN + PT-BR)', () => {
    const skill = fs.readFileSync(path.join(ROOT, 'SKILL.md'), 'utf8');
    const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
    assert.match(skill, /name:\s*taste/);
    assert.match(readme, /## English/);
    assert.match(readme, /## Português \(PT-BR\)/);
  });
});

describe('design packs', () => {
  const expectedPacks = [
    {
      name: 'industrial-paper',
      colors: ['#F4F3EF', '#141413', '#FF4D00'],
    },
    {
      name: 'editorial-spine',
      colors: ['#FDFDFC', '#18181B', '72ch'],
    },
    {
      name: 'high-craft-dark',
      colors: ['#0C0C0E', '#F4F4F5', '#FF4D00'],
    },
  ];

  for (const pack of expectedPacks) {
    it(`${pack.name} has complete DESIGN.md and tokens.css with anti-slop & browser surface rules`, () => {
      const packDir = path.join(ROOT, 'packs', pack.name);
      const designMd = fs.readFileSync(path.join(packDir, 'DESIGN.md'), 'utf8');
      const tokensCss = fs.readFileSync(path.join(packDir, 'tokens.css'), 'utf8');

      for (const token of pack.colors) {
        assert.ok(
          designMd.includes(token) && tokensCss.includes(token),
          `Expected ${pack.name} to define ${token} in DESIGN.md and tokens.css`
        );
      }

      // Anti-slop bans
      assert.match(designMd, /purple/i);
      assert.match(designMd, /neon glow/i);
      assert.match(designMd, /glassmorphism/i);
      assert.match(designMd, /eyebrows/i);
      assert.match(designMd, /emoji/i);

      // Browser surface tokens
      assert.match(tokensCss, /::selection/);
      assert.match(tokensCss, /:focus-visible/);
      assert.match(tokensCss, /scrollbar/);
      assert.match(tokensCss, /tabular-nums/);
      assert.match(tokensCss, /prefers-reduced-motion/);
    });
  }
});

describe('taste CLI', () => {
  it('lists all 3 packs with taste list', () => {
    const out = runCli(['list']);
    assert.match(out, /industrial-paper/);
    assert.match(out, /editorial-spine/);
    assert.match(out, /high-craft-dark/);
  });

  it('prints help with --help', () => {
    const out = runCli(['--help']);
    assert.match(out, /taste list/);
    assert.match(out, /taste init <pack>/);
  });

  it('initializes a pack into --out directory and copies DESIGN.md + tokens.css', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taste-test-'));
    try {
      const target = path.join(tmpDir, 'nested', 'design');
      const out = runCli(['init', 'industrial-paper', '--out', target]);
      assert.match(out, /Initialized "industrial-paper"/);

      const copiedDesign = fs.readFileSync(path.join(target, 'DESIGN.md'), 'utf8');
      const copiedTokens = fs.readFileSync(path.join(target, 'tokens.css'), 'utf8');
      const origDesign = fs.readFileSync(
        path.join(ROOT, 'packs', 'industrial-paper', 'DESIGN.md'),
        'utf8'
      );
      const origTokens = fs.readFileSync(
        path.join(ROOT, 'packs', 'industrial-paper', 'tokens.css'),
        'utf8'
      );

      assert.equal(copiedDesign, origDesign);
      assert.equal(copiedTokens, origTokens);

      // Refuses overwrite without --force
      const fail = runCliExpectFail(['init', 'editorial-spine', '--out', target]);
      assert.notEqual(fail.status, 0);
      assert.match(fail.stderr, /--force/);

      // Overwrites with --force
      const forceOut = runCli(['init', 'editorial-spine', '--out', target, '--force']);
      assert.match(forceOut, /Initialized "editorial-spine"/);
      const updatedDesign = fs.readFileSync(path.join(target, 'DESIGN.md'), 'utf8');
      assert.match(updatedDesign, /editorial-spine/);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('fails cleanly on unknown pack or missing pack', () => {
    const unknown = runCliExpectFail(['init', 'non-existent-pack']);
    assert.notEqual(unknown.status, 0);
    assert.match(unknown.stderr, /unknown pack/i);

    const missing = runCliExpectFail(['init']);
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /missing <pack>/i);
  });
});
