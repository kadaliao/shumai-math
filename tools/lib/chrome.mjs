// 用本机 Chrome 的无界面模式打开页面、运行脚本、截图。不需要额外安装依赖。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CANDIDATES = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
].filter(Boolean);

export async function openChrome({ width = 1280, height = 720 } = {}) {
  const bin = CANDIDATES.find((c) => fs.existsSync(c));
  if (!bin) throw new Error('找不到 Chrome，请用环境变量 CHROME 指定它的路径');
  const profile = fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), 'shumai-chrome-'));
  const proc = spawn(bin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--mute-audio', `--window-size=${width},${height}`, 'about:blank'], { stdio: 'ignore' });
  const portFile = path.join(profile, 'DevToolsActivePort');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let port = 0;
  for (let i = 0; i < 100 && !port; i++) {
    await wait(100);
    if (fs.existsSync(portFile)) port = +fs.readFileSync(portFile, 'utf8').split('\n')[0];
  }
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  const logs = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) {
      const [ok, no] = pending.get(d.id);
      pending.delete(d.id);
      d.error ? no(new Error(d.error.message)) : ok(d.result);
    } else if (d.method === 'Runtime.exceptionThrown') logs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise((ok, no) => {
    pending.set(++id, [ok, no]);
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable');
  const size = (w, h, dpr = 1, mobile = false) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile });
  await size(width, height);
  const run = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).split('\n').slice(0, 4).join('\n'));
    return r.result.value;
  };
  return {
    send, size, run, wait, logs,
    async goto(url, ready = 'document.readyState === "complete"') {
      await send('Page.navigate', { url });
      for (let i = 0; i < 150; i++) {
        await wait(100);
        if (await run(ready).catch(() => false)) return;
      }
      throw new Error(`页面没有就绪：${url} ${logs.join(' | ')}`);
    },
    async shot(file, { width: w, height: h, quality } = {}) {
      const r = await send('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', ...(quality && { quality }), captureBeyondViewport: !!w, ...(w && { clip: { x: 0, y: 0, width: w, height: h, scale: 1 } }) });
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    },
    async close() {
      ws.close();
      proc.kill();
      await wait(200);
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    },
  };
}
