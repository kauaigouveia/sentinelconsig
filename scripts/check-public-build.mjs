import { readdir, lstat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
const root = resolve(process.argv[2] || 'dist');
const sensitive = /^(?:\.env(?:\..*)?|\.git(?:ignore|modules|config)?|\.vercel|server\.cjs(?:\.map)?|server-build)$/i;
const privateExtension = /\.(?:pem|key|p12|pfx|sql|dump|bak|gpg)$/i;
async function inspect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (sensitive.test(entry.name) || privateExtension.test(entry.name)) throw new Error('Private file in public build: ' + p);
    if ((await lstat(p)).isSymbolicLink()) throw new Error('Unexpected symlink in public build: ' + p);
    if (entry.isDirectory()) await inspect(p);
  }
}
await inspect(root);
console.log('Public build security check passed.');
