/* Run from a repository root: node .agents/pwa/check-assets.cjs */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = process.cwd();
const publicDir = fs.existsSync('public/manifest.webmanifest') ? 'public' : '.';
const file = path.join(publicDir, 'manifest.webmanifest');
const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
const base = new URL(publicDir === '.' ? 'https://test.invalid/Matopeli/' : 'https://test.invalid/');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.id, publicDir === '.' ? './' : '/');
const scope = new URL(manifest.scope, base);
assert.ok(new URL(manifest.start_url, base).href.startsWith(scope.href));
assert.equal(scope.origin, base.origin);
const png = (file, width, height) => {
  const buffer = fs.readFileSync(file);
  assert.equal(buffer.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
  assert.equal(buffer.readUInt32BE(16), width, file);
  assert.equal(buffer.readUInt32BE(20), height, file);
  console.log('PASS PNG', path.relative(root, file), width, height);
};
for (const size of [192, 512]) {
  const icon = manifest.icons.find(i => i.type === 'image/png' && i.sizes === `${size}x${size}` && i.purpose === 'any');
  assert.ok(icon, `Missing ${size} PNG`);
  png(path.join(root, publicDir, icon.src.replace(/^\//, '')), size, size);
}
const maskable = manifest.icons.find(i => i.type === 'image/png' && i.purpose === 'maskable');
assert.ok(maskable);
png(path.join(root, publicDir, maskable.src.replace(/^\//, '')), 512, 512);
png(path.join(root, publicDir, publicDir === '.' ? 'icons/apple-touch-icon.png' : 'apple-touch-icon.png'), 180, 180);
if (publicDir === 'public') {
  const source = fs.readFileSync('src/routes/__root.tsx', 'utf8');
  assert.match(source, /rel: "manifest", href: "\/manifest.webmanifest", crossOrigin: "use-credentials"/);
}
console.log('PASS manifest identity, scope, standalone and required PNG assets');
