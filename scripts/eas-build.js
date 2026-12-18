const { spawnSync } = require('node:child_process');

const executable = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const args = ['eas-cli@latest', 'build', ...process.argv.slice(2)];
const result = spawnSync(executable, args, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    EAS_NO_VCS: '1',
  },
});

if (typeof result.status === 'number') {
  process.exit(result.status);
}

process.exit(result.error ? 1 : 0);
