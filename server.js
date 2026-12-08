const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

// Must be one of the first app.use() calls and not on a subdirectory
app.use(unblocker);

app.get('/', (req, res) => {
  res.send('Proxy is running! Go to /proxy/https://example.com');
});

const port = process.env.PORT || 8080;

// The upgrade handler allows unblocker to proxy WebSockets
app.listen(port, () => {
  console.log(`Unblocker proxy listening on http://localhost:${port}`);
}).on('upgrade', unblocker.onUpgrade);
