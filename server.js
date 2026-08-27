const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const email = req.headers['x-loom-user-email'] || '(none)';
  const userId = req.headers['x-loom-user-id'] || '(none)';

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(
    `Hello from loom-cloud!\n\n` +
    `SSO headers injected by the proxy:\n` +
    `  x-loom-user-email: ${email}\n` +
    `  x-loom-user-id:    ${userId}\n\n` +
    `Server time: ${new Date().toISOString()}\n`
  );
});

server.listen(PORT, () => {
  console.log(`Sample app listening on port ${PORT}`);
});
