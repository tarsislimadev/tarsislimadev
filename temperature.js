// From PNCP to Telegram API

import { sendMessage } from './send-message.js';

const latitude = -22.38
const longitude = -47.53

fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FSao_Paulo`)
  .then((response) => response.json())
  .then((data) => ['Open Meteo.com (v1) Forecast','\n',`latitude: ${latitude}`, `longitude: ${longitude}`,'\n', `min: ${data.daily.temperature_2m_min[0]}`, `max: ${data.daily.temperature_2m_max[1]}`].join('\n'))
  .then((message) => sendMessage(message))
  .catch((error) => console.error('Error:', error));
