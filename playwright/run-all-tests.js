// Run every Playwright spec discovered under the configured testDir (./tests).
// Usage: node run-all-tests.js
const { spawnSync } = require('node:child_process');

const command = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const result = spawnSync(command, ['playwright', 'test'], {
  cwd: __dirname,
  stdio: 'inherit',
});

if (result.error) {
  console.error(`Could not start Playwright: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
