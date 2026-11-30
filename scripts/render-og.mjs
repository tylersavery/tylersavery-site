// Render the share card (assets/og/og.html) to static/og.png at 1200x630 with headless Chrome.
// Usage: node scripts/render-og.mjs   (needs Google Chrome installed)
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9341;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'og-'))}`, 'about:blank'], { stdio: 'ignore' });
try {
	let ws;
	for (let i = 0; i < 50 && !ws; i++) {
		try {
			ws = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl;
		} catch {
			await sleep(200);
		}
	}
	if (!ws) throw new Error('Chrome did not start');
	const sock = new WebSocket(ws);
	await new Promise((r) => sock.addEventListener('open', r));
	let id = 0;
	const pending = new Map();
	sock.addEventListener('message', (e) => {
		const m = JSON.parse(e.data);
		if (!pending.has(m.id)) return;
		const p = pending.get(m.id);
		pending.delete(m.id);
		m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
	});
	const send = (method, params = {}) =>
		new Promise((resolve, reject) => {
			const i = ++id;
			pending.set(i, { resolve, reject });
			sock.send(JSON.stringify({ id: i, method, params }));
		});
	await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
	await send('Page.navigate', { url: 'file://' + join(ROOT, 'assets/og/og.html') });
	await sleep(1500);
	const ready = await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === "loaded").length)', awaitPromise: true, returnByValue: true });
	if (!ready.result.value) throw new Error('fonts did not load');
	const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
	const out = join(ROOT, 'static/og.png');
	writeFileSync(out, Buffer.from(shot.data, 'base64'));
	console.log(`${out} (fonts loaded: ${ready.result.value})`);
	sock.close();
} finally {
	chrome.kill();
}
