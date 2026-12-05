import { sendMessage } from './send-message.js';

const model = 'particle-ai/particle-1:free';

const run = async () => {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        // { role: 'system', content: 'You are a intelligent young student.' },
        { role: 'user', content: 'Concursos Públicos em Rio Claro SP' },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content;
  console.log('Message content', `${model}

${content}`);
  await sendMessage(content);
}

run();
