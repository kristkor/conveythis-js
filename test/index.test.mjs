// node --test test/  (fake DOM, no network)
import test from 'node:test'; import assert from 'node:assert/strict';
function fakeDom(existingSrc) {
  const scripts = existingSrc ? [{ src: existingSrc }] : [];
  globalThis.window = { location: { href: 'https://shop.example/' } };
  globalThis.document = {
    getElementsByTagName: () => scripts,
    createElement: () => ({ remove() {} }),
    head: { appendChild(s) { scripts.push(s); setTimeout(() => s.onload(), 0); } },
  };
  return scripts;
}
const fresh = async () => (await import('../index.js?' + Math.random())).loadConveyThis;
test('server: resolves false, touches nothing', async () => {
  delete globalThis.window; delete globalThis.document;
  assert.equal(await (await fresh())({ apiKey: 'pub_abc' }), false);
});
test('rejects a missing or non-public key', async () => {
  fakeDom(); const load = await fresh();
  await assert.rejects(load({}), /pub_/);
  await assert.rejects(load({ apiKey: 'ct_mcp_secret' }), /pub_/);
});
test('adds one script with api_key, even when called twice', async () => {
  const scripts = fakeDom(); const load = await fresh();
  const [a, b] = await Promise.all([load({ apiKey: 'pub_abc123' }), load({ apiKey: 'pub_abc123' })]);
  assert.equal(a && b, true); assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, 'https://cdn.conveythis.com/javascript/conveythis.js?api_key=pub_abc123');
  assert.equal(scripts[0].async, true);
});
test('keeps an already pasted snippet, adds nothing', async () => {
  const scripts = fakeDom('https://cdn.conveythis.com/javascript/conveythis.js?api_key=pub_x'); const load = await fresh();
  assert.equal(await load({ apiKey: 'pub_abc' }), true); assert.equal(scripts.length, 1);
});
test('load error rejects and allows a retry', async () => {
  const scripts = fakeDom(); globalThis.document.head.appendChild = (s) => { scripts.push(s); setTimeout(() => s.onerror(), 0); };
  const load = await fresh();
  await assert.rejects(load({ apiKey: 'pub_abc' }), /could not load/);
  globalThis.document.head.appendChild = (s) => { scripts.push(s); setTimeout(() => s.onload(), 0); };
  assert.equal(await load({ apiKey: 'pub_abc' }), true);
});
