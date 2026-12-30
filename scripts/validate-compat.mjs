#!/usr/bin/env node

/**
 * Compatibility Matrix Validator
 * Validates the cross-platform compatibility matrix
 */

import fs from 'fs';
import path from 'path';

const matrixPath = path.join(process.cwd(), 'configs', 'compatibility-matrix', 'compatibility.json');

try {
  const content = fs.readFileSync(matrixPath, 'utf-8');
  const matrix = JSON.parse(content);

  // Validate structure
  const requiredFields = ['agents', 'skillCompatibility'];
  for (const field of requiredFields) {
    if (!matrix[field]) {
      console.error(`❌ Missing required field: ${field}`);
      process.exit(1);
    }
  }

  // Validate agents
  const agents = Object.keys(matrix.agents);
  console.log(`✓ Agents found: ${agents.join(', ')}`);

  // Validate skill compatibility
  const skills = Object.keys(matrix.skillCompatibility);
  console.log(`✓ Skills with compatibility: ${skills.length}`);

  // Check each skill has all agents
  for (const [skill, platforms] of Object.entries(matrix.skillCompatibility)) {
    for (const agent of agents) {
      if (!platforms[agent]) {
        console.warn(`⚠️  Skill "${skill}" missing agent "${agent}"`);
      }
    }
  }

  console.log('\n✅ Compatibility matrix validated successfully');
  process.exit(0);
} catch (e) {
  console.error('❌ Validation failed:', e.message);
  process.exit(1);
}