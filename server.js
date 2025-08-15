const express = require('express');
const path = require('path');
const cors = require('cors');
const twilio = require('twilio');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);
const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER;
const destinoWhatsApp = process.env.DESTINO_WHATSAPP;

app.use(express.static(path.join(__dirname, 'public')));

app.post('/reservar', async (req, res) => {
  const { nome, data, horario, servico } = req.body;
  try {
    await client.messages.create({
      from: whatsappNumber,
      to: destinoWhatsApp,
      body: `Novo agendamento GS Bronze:\nCliente: ${nome}\nData: ${data}\nHorário: ${horario}\nServiço: ${servico}`
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));