<div align="center">
<img src="./assets/wormgpt-github-banner.png" alt="WormGPT SDK" width="100%" />

# `wormgpt-sdk`

**Official Node.js & Python SDK for the WormGPT OpenAI-Compatible API (`https://api.worm-ai.one/v1`)**

[![API Docs](https://img.shields.io/badge/Docs-docs.worm--ai.one-00D4FF?style=flat-square)](https://docs.worm-ai.one)
[![Cloud IDE](https://img.shields.io/badge/IDE-app.worm--ai.one-1D4ED8?style=flat-square)](https://app.worm-ai.one)
[![Telegram](https://img.shields.io/badge/Support-@WormGPT__ide-26A5E4?style=flat-square)](https://t.me/WormGPT_ide)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=flat-square)](./LICENSE)

</div>

## Features

- Zero-dependency **Node.js (ESM)** streaming SSE client with reasoning & usage capture
- Clean **Python** client compatible with `openai` SDK and direct `httpx` streaming
- Built-in `/v1/usage` balance & 24h/30d burn telemetry helper
- Drop-in configuration template for **Cursor**, **Cline**, and **Continue**

## Node.js Quickstart

```js
import { WormGPTClient } from './node/index.mjs';

const client = new WormGPTClient({ apiKey: process.env.WORMGPT_API_KEY });

for await (const event of client.streamChat({
  model: 'WormGPT-6.5-Turbo',
  messages: [{ role: 'user', content: 'Audit this Express route for IDOR and rate-limit gaps.' }],
})) {
  if (event.type === 'reasoning') process.stderr.write(event.delta);
  if (event.type === 'token') process.stdout.write(event.delta);
}

const usage = await client.getUsage();
console.log('\nBalance:', usage.coins_balance, 'Coins');
```

## Python Quickstart

```python
from python.wormgpt_client import WormGPTClient

client = WormGPTClient()  # Reads WORMGPT_API_KEY from environment
reply = client.chat(
    model="WormGPT-Apex-Sec",
    messages=[{"role": "user", "content": "Design an OWASP API Top 10 checklist for a SaaS backend."}],
)
print(reply["content"])
```

## Supported Models

| Model ID | Context Window | Recommended Workload |
|---|---|---|
| `WormGPT-6.5-Turbo` | 262,144 | High-speed coding, IDE loops, scripting |
| `WormGPT-Apex-Sec` | 262,144 | Authorized security auditing & threat modeling |
| `WormGPT-Pro-Thinking` | 262,144 | Deep reasoning & architectural debugging |
| `WormGPT-Ultra4` | 262,144 | Complex multi-step autonomous workflows |

## Cursor / Cline / Continue

See [`examples/cursor-cline-config.json`](./examples/cursor-cline-config.json). Set your base URL to `https://api.worm-ai.one/v1` and pass your `sk-worm-...` API key generated in [Settings](https://app.worm-ai.one/settings).

## License & Contact

MIT — Copyright (c) 2026 WormGPT ([worm-ai.one](https://worm-ai.one)) · [admin@worm-ai.one](mailto:admin@worm-ai.one) · [@WormGPT_ide](https://t.me/WormGPT_ide)
