const express = require('express');
const app = express();
app.use(express.json());

const VERIFY_TOKEN = 'realestate2024';
const MAKE_URL = 'https://senenzo.app.n8n.cloud/webhook/0c7453b6-3b51-4c38-afc5-61c5ddd742a5';

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

app.post('/webhook', (req, res) => {
  res.sendStatus(200);
  fetch(MAKE_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(req.body)
  });
});

app.listen(process.env.PORT || 3000, () => console.log('Webhook running'));
