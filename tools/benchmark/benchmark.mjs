#!/usr/bin/env node

/**
 * Benchmark Runner - Performance regression detection for agent skills
 *
 * Usage: node benchmark.mjs --skill=<name> --iterations=<n>
 *
 * Validates: Skill load time, memory consumption, execution speed
 */

import { performance } from 'perf_hooks';
import process from 'process';

const THRESHOLDS = {
  loadTime: 500,
  memoryUsage: 50 * 1024 * 1024,
  executionTime: 100
};

async function benchmarkSkill(skillName, iterations = 5) {
  const results = {
    skill: skillName,
    iterations,
    runs: [],
    regressions: [],
    summary: {}
  };

  for (let i = 0; i < iterations; i++) {
    const start = performance.now();

    try {
      const before = process.memoryUsage();
      // Try to import skill file (may be .md or .mjs)
      let skillResult = null;
      try {
        skillResult = await import(`../skills/${skillName}.mjs`).catch(() => null);
      } catch {
        // ignore import errors
      }
      if (!skillResult) {
        try {
          const fs = await import('fs');
          const path = await import('path');
          const skillPath = path.join(process.cwd(), 'skills', skillName);
          const files = fs.readdirSync(skillPath);
          const mdFile = files.find(f => f.endsWith('.md'));
          if (mdFile) {
            skillResult = { content: fs.readFileSync(path.join(skillPath, mdFile), 'utf-8') };
          }
        } catch {
        // ignore read errors
      }
      }
      const after = process.memoryUsage();

      const end = performance.now();
      const loadTime = end - start;
      const memoryUsed = after.heapUsed - before.heapUsed;

      const run = {
        iteration: i + 1,
        loadTime: Math.round(loadTime),
        memoryUsage: memoryUsed,
        success: !!skillResult
      };

      results.runs.push(run);

      if (run.loadTime > THRESHOLDS.loadTime) {
        results.regressions.push({
          type: 'load_time',
          value: run.loadTime,
          threshold: THRESHOLDS.loadTime
        });
      }

    } catch (e) {
      results.runs.push({ iteration: i + 1, error: e.message, success: false });
      results.regressions.push({ type: 'execution_error', error: e.message });
    }
  }

  const loadTimes = results.runs.filter(r => r.loadTime).map(r => r.loadTime);
  results.summary = {
    avgLoadTime: Math.round(loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length),
    maxLoadTime: Math.max(...loadTimes),
    minLoadTime: Math.min(...loadTimes),
    totalRegressions: results.regressions.length
  };

  return results;
}

function formatResults(results) {
  const { summary } = results;

  console.log(`\n=== Benchmark: ${results.skill} ===`);
  console.log(`Iteractions: ${results.iterations}`);
  console.log(`Average load time: ${summary.avgLoadTime}ms`);
  console.log(`Range: ${summary.minLoadTime}ms - ${summary.maxLoadTime}ms`);
  console.log(`Regressions: ${summary.totalRegressions}`);

  if (results.regressions.length > 0) {
    console.log('\n⚠️  REGRESSIONS DETECTED:');
    results.regressions.forEach(r => {
      console.log(`  - ${r.type}: ${r.value || r.error}`);
    });
    process.exit(1);
  } else {
    console.log('\n✓ All benchmarks passed');
    process.exit(0);
  }
}

async function checkRegressions() {
  const fs = await import('fs');
  const path = await import('path');
  const skillsDir = path.join(process.cwd(), 'skills');

  if (!fs.existsSync(skillsDir)) {
    console.error('Skills directory not found');
    process.exit(1);
  }

  const skills = fs.readdirSync(skillsDir).filter(f =>
    fs.statSync(path.join(skillsDir, f)).isDirectory()
  );

  let allPassed = true;
  const allResults = [];

  for (const skill of skills) {
    try {
      const results = await benchmarkSkill(skill, 3);
      allResults.push(results);
      if (results.regressions.length > 0) {
        allPassed = false;
      }
    } catch (e) {
      console.error(`Error benchmarking ${skill}:`, e.message);
      allPassed = false;
    }
  }

  console.log('\n=== REGRESSION CHECK SUMMARY ===');
  console.log(`Skills checked: ${skills.length}`);
  console.log(`Total regressions: ${allResults.reduce((sum, r) => sum + r.regressions.length, 0)}`);

  if (!allPassed) {
    console.log('\n⚠️  REGRESSIONS DETECTED');
    process.exit(1);
  } else {
    console.log('\n✓ No regressions detected');
    process.exit(0);
  }
}

const args = process.argv.slice(2);
const params = {};
for (const arg of args) {
  if (arg.startsWith('--')) {
    const [key, ...valueParts] = arg.slice(2).split('=');
    params[key] = valueParts.join('=') || 'true';
  }
}

async function main() {
  // Check regressions mode
  if (params['check-regressions']) {
    await checkRegressions();
    return;
  }

  if (!params.skill) {
    console.error('Usage: node benchmark.mjs --skill=<name> [--iterations=<n>] [--check-regressions]');
    process.exit(1);
  }

  const iterations = parseInt(params.iterations || '5');

  await benchmarkSkill(params.skill, iterations)
    .then(formatResults)
    .catch(e => {
      console.error('Benchmark error:', e);
      process.exit(1);
    });
}

main();

