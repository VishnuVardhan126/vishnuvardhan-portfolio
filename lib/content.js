import fs from 'node:fs';
import path from 'node:path';

// Page markup lives in /content/*.html so text can be edited without touching code.
export function readContent(name) {
  const read = (n) => fs.readFileSync(path.join(process.cwd(), 'content', `${n}.html`), 'utf8');
  // {{projects}} pulls in the shared project list, so it is edited in one place
  return read(name).replace('{{projects}}', () => read('projects'));
}
