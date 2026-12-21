#!/usr/bin/env node
/**
 * Minimal CLI for WormGPT API (https://api.worm-ai.one/v1).
 * Usage:
 *   WORMGPT_API_KEY=sk-worm-... node node/cli.mjs usage
 *   WORMGPT_API_KEY=sk-worm-... node node/cli.mjs models
 *   WORMGPT_API_KEY=sk-worm-... node node/cli.mjs ask WormGPT-6.5-Turbo "Explain CORS credentials risk"
 */

import { WormGPTClient } from './index.mjs';

const [, , cmd = 'usage', arg1, ...rest] = process.argv;
const client = new WormGPTClient();

if (cmd === 'models') {
  console.log(JSON.stringify(await client.listModels(), null, 2));
} else if (cmd === 'usage') {
  console.log(JSON.stringify(await client.getUsage(), null, 2));
} else if (cmd === 'ask') {
  const model = arg1 || 'WormGPT-6.5-Turbo';
  const prompt = rest.join(' ').trim();
  if (!prompt) {
    console.error('Usage: node node/cli.mjs ask <model> "<prompt>"');
    process.exit(1);
  }
  for await (const ev of client.streamChat({ model, messages: [{ role: 'user', content: prompt }] })) {
    if (ev.type === 'token') process.stdout.write(ev.delta);
  }
  process.stdout.write('\n');
} else {
  console.error('Commands: usage | models | ask <model> "<prompt>"');
  process.exit(1);
}
