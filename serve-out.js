// Tiny static server for the built export in ./out (dev preview only).
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "out");
const PORT = 4599;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    let fsPath = path.join(ROOT, p);
    try {
      if (fs.existsSync(fsPath) && fs.statSync(fsPath).isDirectory()) {
        fsPath = path.join(fsPath, "index.html");
      } else if (!path.extname(fsPath)) {
        // trailingSlash export: /shop/foo -> /shop/foo/index.html
        const alt = path.join(ROOT, p, "index.html");
        if (fs.existsSync(alt)) fsPath = alt;
      }
      const data = fs.readFileSync(fsPath);
      res.writeHead(200, { "Content-Type": TYPES[path.extname(fsPath)] || "application/octet-stream" });
      res.end(data);
    } catch (e) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("404");
    }
  })
  .listen(PORT, () => console.log(`athletica out/ served on http://localhost:${PORT}`));
