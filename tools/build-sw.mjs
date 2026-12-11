// 產生 sw.js 的預先快取清單與版本號。
// 改了任何網站檔案（html、css、js、data、strokes、圖示）之後都要跑一次：
//   node tools/build-sw.mjs
// 版本號是所有檔案內容的雜湊，內容沒變就不會變，手機也就不會重新下載。
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

// 要放進快取的檔案與資料夾
const ENTRIES = [
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'css',
  'js',
  'data',
  'strokes',
];

function walk(p) {
  const full = join(root, p);
  if (statSync(full).isDirectory()) {
    return readdirSync(full).sort().flatMap((name) => walk(join(p, name)));
  }
  return [p.split(sep).join('/')];
}

export function listAssets() {
  return ENTRIES.flatMap(walk);
}

export function buildVersion(assets) {
  const hash = createHash('sha256');
  for (const a of assets) {
    hash.update(a);
    const buf = readFileSync(join(root, a));
    // 文字檔把 CRLF 當 LF 算，git 在 Windows 換行轉換不會讓版本號亂變
    hash.update(a.endsWith('.png') ? buf : buf.toString('utf8').replace(/\r\n/g, '\n'));
  }
  return hash.digest('hex').slice(0, 10);
}

// 直接執行時才改寫 sw.js（測試 import 時不改）
if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') {
  const assets = listAssets();
  const version = buildVersion(assets);
  const swPath = join(root, 'sw.js');
  const src = readFileSync(swPath, 'utf8');
  const block = `// ==== 以下由 tools/build-sw.mjs 產生，請勿手改 ====\nconst VERSION = '${version}';\nconst ASSETS = [\n  './',\n${assets.map((a) => `  '${a}',`).join('\n')}\n];\n// ==== 產生區結束 ====`;
  const out = src.replace(/\/\/ ==== 以下由 tools\/build-sw\.mjs 產生[\s\S]*?\/\/ ==== 產生區結束 ====/, block);
  if (out === src && !src.includes(`VERSION = '${version}'`)) throw new Error('sw.js 找不到產生區標記');
  writeFileSync(swPath, out);
  console.log(`sw.js 已更新：版本 ${version}，共 ${assets.length + 1} 個檔案`);
}
