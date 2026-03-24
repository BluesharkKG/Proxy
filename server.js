const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  res.type('text/plain').send('✅ Server is running!');
});

app.get('/message', (_req, res) => {
  res.json({ text: '🔥 This came from YOUR server!' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
