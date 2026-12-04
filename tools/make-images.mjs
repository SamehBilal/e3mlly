// App icons, the social share card and the install screenshots, drawn by Edge (or Chrome) headless.
// Needs the local server running:  node tools/serve.mjs 5180   then:  node tools/make-images.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const base = process.env.BASE || 'http://localhost:5180/';
const browser = [process.env.BROWSER, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium']
	.find((b) => b && existsSync(b));
if (!browser) throw new Error('No Edge or Chrome found — set BROWSER=/path/to/browser');

const profile = join(tmpdir(), 'e3mlly-shots');
const shot = (url, out, w, h, scale = 1) => {
	execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, `--window-size=${w},${h}`,
		`--force-device-scale-factor=${scale}`, '--virtual-time-budget=6000', `--screenshot=${join(root, out)}`, base + url], { stdio: 'ignore' });
	console.log(out);
};

mkdirSync(join(root, 'assets/icons'), { recursive: true });
mkdirSync(join(root, 'assets/og'), { recursive: true });
mkdirSync(join(root, 'assets/screens'), { recursive: true });

shot('tools/brand.html?kind=icon', 'assets/icons/icon-512.png', 512, 512);
shot('tools/brand.html?kind=icon', 'assets/icons/icon-192.png', 512, 512, 192 / 512); // headless windows can't be smaller than ~500px, so scale down
shot('tools/brand.html?kind=icon', 'assets/icons/apple-touch-icon.png', 512, 512, 180 / 512);
shot('tools/brand.html?kind=maskable', 'assets/icons/maskable-512.png', 512, 512);
shot('tools/brand.html?kind=og', 'assets/og/e3mlly.png', 1200, 630);

/* what the install sheet shows: phone-sized, then desktop */
shot('#/', 'assets/screens/phone-home.png', 540, 1170, 1.5); // headless won't lay out narrower than ~500px
shot('#/finder?q=my%20sister%20turns%2025%2C%20loves%20photography%20and%20coffee%2C%20under%206000', 'assets/screens/phone-finder.png', 540, 1170, 1.5); // headless won't lay out narrower than ~500px
shot('#/p/instax', 'assets/screens/phone-gift.png', 540, 1170, 1.5); // headless won't lay out narrower than ~500px
shot('#/', 'assets/screens/desktop-home.png', 1280, 800);
shot('#/shop?for=her', 'assets/screens/desktop-shop.png', 1280, 800);

rmSync(profile, { recursive: true, force: true });
