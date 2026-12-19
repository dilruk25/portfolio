import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const PORT = Number(process.env.PLAYWRIGHT_PORT || 3100);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function resolveFilePath(urlPath) {
  let clean = decodeURIComponent(urlPath.split("?")[0]);
  if (clean.startsWith("/portfolio/")) {
    clean = clean.slice("/portfolio".length);
  } else if (clean === "/portfolio") {
    clean = "/";
  }

  const normalized = path.normalize(clean).replace(/^(\.\.(\/|\\|$))+/, "");
  const candidates =
    normalized === "/"
      ? ["index.html"]
      : [
          normalized.replace(/^\/+/, ""),
          `${normalized.replace(/^\/+|\/+$/g, "")}.html`,
          path.join(normalized.replace(/^\/+|\/+$/g, ""), "index.html"),
        ];

  for (const rel of candidates) {
    const abs = path.join(OUT_DIR, rel);
    if (abs.startsWith(OUT_DIR) && fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      return abs;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFilePath(req.url || "/");
  if (!filePath) {
    const fallback = path.join(OUT_DIR, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    fs.createReadStream(fallback).pipe(res);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Static export server listening on http://127.0.0.1:${PORT}`);
});
