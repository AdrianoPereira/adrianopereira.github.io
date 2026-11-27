/**
 * Gera os PDFs do currículo (public/cv/*.pdf) a partir das páginas /cv/ e /en/cv/
 * do site já compilado em dist/. Use `npm run cv`, que compila o site antes.
 *
 * Precisa do Google Chrome, Chromium ou Edge instalado. Para apontar outro
 * executável, defina a variável de ambiente CHROME_PATH.
 */
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = join(root, 'dist');
const out = join(root, 'public', 'cv');

const targets = [
  { path: '/cv/', file: 'adriano-almeida-cv-pt.pdf' },
  { path: '/en/cv/', file: 'adriano-almeida-cv-en.pdf' },
];

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((path) => existsSync(path));

if (!existsSync(join(dist, 'cv', 'index.html'))) {
  console.error('dist/cv/ não existe. Rode `npm run cv` (que compila o site antes).');
  process.exit(1);
}
if (!chrome) {
  console.error('Chrome/Chromium/Edge não encontrado. Defina CHROME_PATH com o caminho do executável.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

// Servidor estático mínimo só para o Chrome ler o site compilado.
const server = createServer((request, response) => {
  const url = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file = normalize(join(dist, url));
  if (!file.startsWith(dist)) {
    response.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  response.end(readFileSync(file));
});

const print = (url, file) =>
  new Promise((done, fail) => {
    const profileDir = mkdtempSync(join(tmpdir(), 'cv-chrome-'));
    execFile(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--user-data-dir=${profileDir}`,
        `--print-to-pdf=${file}`,
        url,
      ],
      { timeout: 90_000 },
      (error) => {
        try {
          rmSync(profileDir, { recursive: true, force: true });
        } catch {}
        if (error && !existsSync(file)) fail(error);
        else done();
      },
    );
  });

mkdirSync(out, { recursive: true });
server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  try {
    for (const target of targets) {
      const file = join(out, target.file);
      rmSync(file, { force: true });
      await print(`http://127.0.0.1:${port}${target.path}`, file);
      console.log(`ok  public/cv/${target.file}  (${Math.round(statSync(file).size / 1024)} kB)`);
    }
  } catch (error) {
    console.error('Falha ao gerar o PDF:', error.message);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
