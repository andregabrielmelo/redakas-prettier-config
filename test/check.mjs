// Proves the config formats as it should: Prettier, reading this package's options through the
// "prettier" key of package.json, accepts every file in test/formatted/ (TypeScript, and an Angular
// template through the angular parser) and flags test/unformatted.ts. --ignore-path '' reads no
// .prettierignore, which skips the unformatted fixture for `npm run format:check`.
import { execFileSync } from 'node:child_process';

const check = (paths) => {
  try {
    execFileSync('npx', ['prettier', '--check', '--ignore-path', '', ...paths], { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
};

let failed = false;
if (!check(['test/formatted'])) {
  console.error('prettier --check test/formatted: expected no changes');
  failed = true;
}
if (check(['test/unformatted.ts'])) {
  console.error('prettier --check test/unformatted.ts: expected it to need formatting');
  failed = true;
}

if (failed) {
  process.exit(1);
}
console.log('Prettier accepts the formatted fixtures and flags the unformatted one.');
