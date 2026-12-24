#!/usr/bin/env node
// 极简静态服务器：node tools/serve.mjs [端口]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'web');
const wanted = Number(process.env.PORT || process.argv[2] || 8765);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.m4a': 'audio/mp4',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (rel.endsWith('/')) rel += 'index.html';
    const file = path.join(root, rel);
    if (!file.startsWith(root)) {
      res.writeHead(403).end();
      return;
    }
    fs.readFile(file, (err, buf) => {
      if (err) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('404');
        return;
      }
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
      if (range && +range[1] < buf.length) {
        const end = Math.min(range[2] ? +range[2] : buf.length - 1, buf.length - 1);
        res.writeHead(206, {
          'content-type': types[path.extname(file)] || 'application/octet-stream',
          'content-range': `bytes ${range[1]}-${end}/${buf.length}`,
          'accept-ranges': 'bytes',
          'cache-control': 'no-cache',
        });
        res.end(buf.subarray(+range[1], end + 1));
        return;
      }
      res.writeHead(200, {
        'accept-ranges': 'bytes',
        'content-type': types[path.extname(file)] || 'application/octet-stream',
        'cache-control': 'no-cache',
      });
      res.end(buf);
    });
  });

// 端口被占用时自动往后找一个空闲的
let port = wanted;
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && port < wanted + 30) {
    port += 1;
    server.listen(port, '127.0.0.1');
    return;
  }
  console.error(`无法启动本地服务：${err.message}`);
  process.exit(1);
});
server.on('listening', () => console.log(`数脉已启动：http://localhost:${port}`));
server.listen(port, '127.0.0.1');
