import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

// Simple static file server for dist/
const distDir = path.resolve('dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0].split('#')[0];
  let filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);

  if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Error loading file');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(54321, '127.0.0.1', async () => {
  console.log('Static server listening on http://127.0.0.1:54321');
  try {
    const browser = await puppeteer.launch({
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none', '--disable-gpu']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });
    
    console.log('Navigating to http://127.0.0.1:54321/#dossier ...');
    await page.goto('http://127.0.0.1:54321/#dossier', { waitUntil: 'networkidle0', timeout: 30000 });

    await page.evaluate(async () => {
      window.location.hash = '#dossier';
      await document.fonts.ready;
    });

    await new Promise(r => setTimeout(r, 2000));

    const pdfPath = './Dossier_Strategique_Sport_Plus_Conseil_Master_STAPS.pdf';
    console.log('Generating PDF to:', pdfPath);
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, bottom: 0, left: 0, right: 0 }
    });

    await browser.close();
    console.log('PDF generation finished successfully!');
  } catch (err) {
    console.error('Error during PDF export:', err);
  } finally {
    server.close();
  }
});
