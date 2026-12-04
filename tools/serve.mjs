// A tiny static server for local preview: node tools/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = +process.argv[2] || 5180;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ico': 'image/x-icon' };

createServer(async (req, res) => {
	let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	if (path.endsWith('/')) path += 'index.html';
	const file = normalize(join(root, path));
	if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
	try {
		const body = await readFile(file);
		res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
	} catch {
		res.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
	}
}).listen(port, '127.0.0.1', () => console.log(`e3mlly on http://localhost:${port}`));
