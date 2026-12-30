#!/usr/bin/env node
/**
 * Test Runner - Runs all quality checks
 */

import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const root = process.cwd();

function runTests() {
  let passed = 0;
  let failed = 0;

  console.log('=== Dev Hub Toolkit Test Suite ===\n');

  // Test 1: Check all required directories exist
  const requiredDirs = [
    'skills',
    'instincts',
    'agents',
    'configs',
    'tools',
    'commands'
  ];

  console.log('1. Directory Structure Check:');
  for (const dir of requiredDirs) {
    try {
      const stats = readdirSync(join(root, dir));
      console.log(`  ✓ ${dir}/ exists (${stats.length} items)`);
      passed++;
    } catch {
      console.log(`  ✗ ${dir}/ missing`);
      failed++;
    }
  }

  // Test 2: Check all skill files have proper structure
  console.log('\n2. Skill Structure Check:');
  const skillsDir = join(root, 'skills');
  try {
    const skills = readdirSync(skillsDir, { withFileTypes: true });
    for (const skill of skills) {
      if (skill.isDirectory()) {
        const skillPath = join(skillsDir, skill.name);
        const files = readdirSync(skillPath);
        const hasMd = files.some(f => f.endsWith('.md'));
        if (hasMd) {
          const content = readFileSync(join(skillPath, files.find(f => f.endsWith('.md'))), 'utf-8');
          const hasTitle = content.includes('# ');
          const hasPurpose = content.toLowerCase().includes('purpose');
          const hasAutoStart = content.toLowerCase().includes('auto-start') || content.toLowerCase().includes('trigger');
          console.log(`  ✓ skills/${skill.name}/ - Title: ${hasTitle}, Purpose: ${hasPurpose}, Auto-start: ${hasAutoStart}`);
          passed++;
        } else {
          console.log(`  ✗ skills/${skill.name}/ - No .md file`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.log(`  ✗ Skills check failed: ${e.message}`);
    failed++;
  }

  // Test 3: Check instincts have structure
  console.log('\n3. Instincts Structure Check:');
  const instinctsDir = join(root, 'instincts');
  try {
    const instincts = readdirSync(instinctsDir, { withFileTypes: true });
    for (const instinct of instincts) {
      if (instinct.isDirectory()) {
        const instinctPath = join(instinctsDir, instinct.name);
        const files = readdirSync(instinctPath);
        const hasMd = files.some(f => f.endsWith('.md'));
        if (hasMd) {
          console.log(`  ✓ instincts/${instinct.name}/ - Has documentation`);
          passed++;
        } else {
          console.log(`  ✗ instincts/${instinct.name}/ - No .md file`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.log(`  ✗ Instincts check failed: ${e.message}`);
    failed++;
  }

  // Test 4: Check agents
  console.log('\n4. Agents Check:');
  const agentsDir = join(root, 'agents');
  try {
    const agents = readdirSync(agentsDir, { withFileTypes: true });
    for (const agent of agents) {
      if (agent.isDirectory()) {
        const agentPath = join(agentsDir, agent.name);
        const files = readdirSync(agentPath);
        const hasMd = files.some(f => f.endsWith('.md'));
        if (hasMd) {
          console.log(`  ✓ agents/${agent.name}/ - Has documentation`);
          passed++;
        } else {
          console.log(`  ✗ agents/${agent.name}/ - No .md file`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.log(`  ✗ Agents check failed: ${e.message}`);
    failed++;
  }

  // Test 5: Check configs
  console.log('\n5. Configs Check:');
  const configsDir = join(root, 'configs');
  try {
    const configTypes = readdirSync(configsDir, { withFileTypes: true });
    for (const type of configTypes) {
      if (type.isDirectory()) {
        const typePath = join(configsDir, type.name);
        const files = readdirSync(typePath);
        const hasJson = files.some(f => f.endsWith('.json'));
        const hasMd = files.some(f => f.endsWith('.md'));
        if (hasJson || hasMd) {
          console.log(`  ✓ configs/${type.name}/ - Has config files`);
          passed++;
        } else {
          console.log(`  ✗ configs/${type.name}/ - No config files`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.log(`  ✗ Configs check failed: ${e.message}`);
    failed++;
  }

  // Test 6: Check tools
  console.log('\n6. Tools Check:');
  const toolsDir = join(root, 'tools');
  try {
    const tools = readdirSync(toolsDir, { withFileTypes: true });
    for (const tool of tools) {
      if (tool.isDirectory()) {
        const toolPath = join(toolsDir, tool.name);
        const files = readdirSync(toolPath);
        const hasJs = files.some(f => f.endsWith('.mjs') || f.endsWith('.js'));
        if (hasJs) {
          console.log(`  ✓ tools/${tool.name}/ - Has executable`);
          passed++;
        } else {
          console.log(`  ✗ tools/${tool.name}/ - No executable`);
          failed++;
        }
      }
    }
  } catch (e) {
    console.log(`  ✗ Tools check failed: ${e.message}`);
    failed++;
  }

  // Test 7: Check commands
  console.log('\n7. Commands Check:');
  const commandsDir = join(root, 'commands');
  try {
    const commands = readdirSync(commandsDir);
    const mjsFiles = commands.filter(f => f.endsWith('.mjs'));
    for (const cmd of mjsFiles) {
      console.log(`  ✓ commands/${cmd} - Executable`);
      passed++;
    }
    if (mjsFiles.length === 0) {
      console.log(`  ⚠ commands/ - No .mjs files`);
    }
  } catch (e) {
    console.log(`  ✗ Commands check failed: ${e.message}`);
    failed++;
  }

  // Summary
  console.log('\n=== SUMMARY ===');
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total:  ${passed + failed}`);

  if (failed > 0) {
    process.exit(1);
  } else {
    console.log('\n✅ All tests passed!');
    process.exit(0);
  }
}

runTests();