const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const indexPath = path.join(__dirname, 'index.html');

app.disable('x-powered-by');

app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.status(405).send('Method Not Allowed');
    return;
  }
  if (req.path === '/' || req.path === '/index.html') {
    res.sendFile(indexPath);
    return;
  }
  if (req.path === '/favicon.ico') {
    res.status(204).end();
    return;
  }
  res.sendFile(indexPath);
});

app.listen(PORT, HOST, () => {
  console.log(`DEAD SHIFT listening on http://${HOST}:${PORT}`);
});
