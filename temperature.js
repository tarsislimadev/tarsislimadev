// From PNCP to Telegram API

import { sendMessage } from './send-message.js';

fetch(`https://api.open-meteo.com/v1/forecast?latitude=-22.38&longitude=-47.53&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FSao_Paulo`)
  .then((response) => response.json())
  .then((data) => `min: ${data.daily.temperature_2m_min[0]}; max: ${data.daily.temperature_2m_max[1]}`)
  .then((message) => sendMessage(message))
  .catch((error) => console.error('Error:', error));
