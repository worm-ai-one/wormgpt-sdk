import { WormGPTClient } from '../node/index.mjs';

const client = new WormGPTClient();

for await (const ev of client.streamChat({
  model: 'WormGPT-Pro-Thinking',
  messages: [{ role: 'user', content: 'Outline a zero-downtime Postgres migration strategy.' }],
})) {
  if (ev.type === 'reasoning') process.stderr.write(ev.delta);
  if (ev.type === 'token') process.stdout.write(ev.delta);
}
process.stdout.write('\n');
