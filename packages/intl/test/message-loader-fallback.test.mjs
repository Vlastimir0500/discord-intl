import test from 'node:test';
import m from '../dist/message-loader.js';
const { MessageLoader } = m;
const mk = async (k) => { const l = new MessageLoader({ 'en-US': async () => ({ default: { [k]: [k] } }) }, 'en-US'); await l.waitForDefaultLocale(); return l; };
test('cycle', async () => {
  const [a, b] = await Promise.all(['a', 'b'].map(mk));
  a.fallbackWith(b); b.fallbackWith(a);
  try { a.get('missing', 'en-US'); console.log('RESULT no error'); } catch (e) { console.log('RESULT', e.name, e.message); }
});
