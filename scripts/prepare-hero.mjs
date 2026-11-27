// Deterministic encoding of the official A01 JPEG; no retouching or geometry changes.
import { createRequire } from 'node:module';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const require = createRequire(import.meta.url);
const sharp = require(require.resolve('sharp', { paths: [require.resolve('next/package.json')] }));
const root = new URL('../', import.meta.url);
const source = new URL('WhatsApp Image 2026-11-24 at 19.19.12.jpeg', root);
const destination = new URL('public/renders/optimized/', root);
await mkdir(destination, { recursive: true });
const pipeline = () => sharp(fileURLToPath(source)).rotate();
const settings = { quality: 55, effort: 6, chromaSubsampling: '4:4:4' };
const desktop = await pipeline().avif(settings).toFile(fileURLToPath(new URL('a01.avif', destination)));
// Same 640-pixel crop centered at x=665 used by prepare-renders.py.
const mobile = await pipeline().extract({ left: 345, top: 0, width: 640, height: 685 }).avif(settings).toFile(fileURLToPath(new URL('a01-mobile.avif', destination)));
await writeFile(new URL('manifest.json', destination), JSON.stringify({ source: fileURLToPath(source).split('/').pop(), sha256: createHash('sha256').update(await readFile(source)).digest('hex'), settings, desktop, mobile, mobileCrop: { left: 345, top: 0, width: 640, height: 685 } }, null, 2) + '\n');
console.log({ desktopBytes: desktop.size, mobileBytes: mobile.size });
