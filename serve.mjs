// Simple static server for the project root at http://localhost:3000
// Supports clean URLs: /about -> /about/index.html or /about.html
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
};

async function exists(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const safe = normalize(urlPath).replace(/^([.][.][/\\])+/, "");
    let candidates = [];
    if (safe.endsWith("/")) {
      candidates = [join(root, safe, "index.html")];
    } else if (extname(safe)) {
      candidates = [join(root, safe)];
    } else {
      candidates = [
        join(root, safe + ".html"),
        join(root, safe, "index.html"),
      ];
    }
    for (const file of candidates) {
      if (await exists(file)) {
        const body = await readFile(file);
        res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
        res.end(body);
        return;
      }
    }
    const notFound = join(root, "404.html");
    if (await exists(notFound)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(await readFile(notFound));
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  } catch (err) {
    res.writeHead(500);
    res.end(String(err));
  }
}).listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}`);
});
