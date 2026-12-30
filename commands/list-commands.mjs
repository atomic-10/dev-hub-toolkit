#!/usr/bin/env node
import { readFileSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

const root = process.cwd();
const commandsDir = resolve(root, 'commands');
const skillsDir = resolve(root, 'skills');

function scanDirectory(dir, base = '') {
  const results = [];
  if (!dir.includes('node_modules') && !dir.includes('.git')) {
    try {
      const entries = readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...scanDirectory(fullPath, base));
        } else if (entry.name.endsWith('.md')) {
          const content = readFileSync(fullPath, 'utf-8');
          results.push({ file: fullPath.replace(root, '.'), title: extractTitle(content) });
        }
      }
    } catch {}
  }
  return results;
}

function extractTitle(content) {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].replace(/^[{"]|[{"]$/g, '') : 'Untitled';
}

console.log('## Available Components\n');

console.log('### Skills');
const skills = scanDirectory(skillsDir);
for (const s of skills) console.log(`- [[${s.file}]](${s.file}) — ${s.title}`);

console.log('\n### Instincts');
const instinctsDir = resolve(root, 'instincts');
const instincts = scanDirectory(instinctsDir);
for (const i of instincts) console.log(`- [[${i.file}]](${i.file}) — ${i.title}`);

console.log('\n### Agents');
const agentsDir = resolve(root, 'agents');
const agents = scanDirectory(agentsDir);
for (const a of agents) console.log(`- [[${a.file}]](${a.file}) — ${a.title}`);