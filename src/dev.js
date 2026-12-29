// Dev server: rebuilds when src/ changes and reloads the browser. No dependencies.
const http = require('http'), fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');
const root = path.join(__dirname, '..', 'docs'), port = Number(process.env.PORT) || 3000;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const reload = '<script>new EventSource("/__reload").onmessage=()=>location.reload()</script>';
const clients = new Set();
const build = () => spawnSync(process.execPath, [path.join(__dirname, 'build.js')], { stdio: 'inherit' }).status === 0;

let timer;
const changed = rebuild => {
  clearTimeout(timer);
  timer = setTimeout(() => { if (!rebuild || build()) clients.forEach(c => c.write('data: reload\n\n')); }, 150);
};

build();
fs.watch(__dirname, () => changed(true));
fs.watch(root, (_, f) => /\.(css|js|svg)$/.test(f || '') && changed(false));

http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  if (url === '/__reload') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    res.write('\n'); clients.add(res); req.on('close', () => clients.delete(res)); return;
  }
  const file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    const ext = path.extname(file);
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(ext === '.html' ? data.toString().replace('</body>', reload + '</body>') : data);
  });
}).on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Port ${port} is in use. Close the other program or set PORT.` : e.message); process.exit(1); })
  .listen(port, '127.0.0.1', () => console.log(`Running at http://localhost:${port}  (Ctrl+C to stop)`));
