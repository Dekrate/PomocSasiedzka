/**
 * PomocSąsiedzka E2E Test Server
 * Serves static files from the parent directory on port 3456.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  const url = req.url === '/' ? '/index.html' : req.url;
  const filePath = path.join(ROOT, url);
  const ext = path.extname(filePath);

  // Security: ensure file is within ROOT
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  console.log(`  [server] ${req.method} ${url}`);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server error');
      }
      return;
    }

    const contentType = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

function start() {
  return new Promise((resolve) => {
    server.listen(PORT, () => {
      console.log(`🌐 Test server running at http://localhost:${PORT}`);
      resolve(server);
    });
  });
}

function stop(serverInstance) {
  return new Promise((resolve) => {
    serverInstance.close(() => {
      console.log('  [server] Stopped');
      resolve();
    });
  });
}

// Export for test.js usage
module.exports = { start, stop, PORT };

// Allow direct execution: node server.js
if (require.main === module) {
  start();
}
