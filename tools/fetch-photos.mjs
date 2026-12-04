// Download every product photo named in assets/js/data.js from Wikimedia Commons into assets/img/<id>.jpg.
// Already-downloaded photos are skipped, so it's safe to run again after adding products.
//   node tools/fetch-photos.mjs
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from '../assets/js/data.js';

const dir = fileURLToPath(new URL('../assets/img/', import.meta.url));
const UA = { 'user-agent': 'e3mlly-catalog/0.1 (product photo fetch)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = (f) => access(f).then(() => true, () => false);

await mkdir(dir, { recursive: true });
let failed = 0;
for (const p of PRODUCTS) {
	const out = `${dir}${p.id}.jpg`;
	if (await exists(out)) continue;
	try {
		const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&iiurlwidth=800&titles=${encodeURIComponent('File:' + p.photo.file)}`;
		const info = await (await fetch(api, { headers: UA })).json();
		const url = Object.values(info.query.pages)[0].imageinfo?.[0]?.thumburl;
		if (!url) throw new Error('no such file on Commons');
		let res;
		for (let tries = 0; tries < 4; tries++) {
			res = await fetch(url, { headers: UA });
			if (res.status !== 429) break;
			await sleep(8000 * (tries + 1));
		}
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		await writeFile(out, Buffer.from(await res.arrayBuffer()));
		console.log(`✓ ${p.id}`);
	} catch (e) {
		failed++;
		console.log(`✗ ${p.id}: ${e.message}`);
	}
	await sleep(2500);
}
console.log(failed ? `${failed} failed — run again later` : 'all photos in place');
