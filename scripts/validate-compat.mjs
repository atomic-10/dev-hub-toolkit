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
  const requiredFields = ['platforms', 'features'];
  for (const field of requiredFields) {
    if (!matrix[field]) {
      console.error(`❌ Missing required field: ${field}`);
      process.exit(1);
    }
  }

  // Validate platforms
  const platforms = Object.keys(matrix.platforms);
  console.log(`✓ Platforms found: ${platforms.join(', ')}`);

  // Validate features
  const features = Object.keys(matrix.features);
  console.log(`✓ Features found: ${features.length}`);

  // Check each feature has all platforms
  for (const [feature, platforms] of Object.entries(matrix.features)) {
    for (const platform of ['claude-code', 'codex', 'opencode', 'cursor']) {
      if (!platforms[platform]) {
        console.warn(`⚠️  Feature "${feature}" missing platform "${platform}"`);
      }
    }
  }

  console.log('\n✅ Compatibility matrix validated successfully');
  process.exit(0);
} catch (e) {
  console.error('❌ Validation failed:', e.message);
  process.exit(1);
}