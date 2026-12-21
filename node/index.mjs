/**
 * Official zero-dependency Node.js SDK for WormGPT (https://api.worm-ai.one/v1).
 */

export class WormGPTClient {
  constructor({ apiKey = process.env.WORMGPT_API_KEY, baseUrl = 'https://api.worm-ai.one/v1' } = {}) {
    if (!apiKey) throw new Error('WORMGPT_API_KEY is required (create one at https://app.worm-ai.one/settings).');
    this.apiKey = apiKey;
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  _headers() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async listModels() {
    const res = await fetch(`${this.baseUrl}/models`, { headers: this._headers() });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    return res.json();
  }

  async getUsage() {
    const res = await fetch(`${this.baseUrl}/usage`, { headers: this._headers() });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    return res.json();
  }

  async chat({ model = 'WormGPT-6.5-Turbo', messages, temperature = 0.6, maxTokens = 4096 }) {
    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: this._headers(),
      body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens, stream: false }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    return res.json();
  }

  async *streamChat({ model = 'WormGPT-6.5-Turbo', messages, temperature = 0.6, maxTokens = 4096 }) {
    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: this._headers(),
      body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens, stream: true }),
    });
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}: ${await res.text()}`);

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.startsWith('data:')) continue;
        const raw = line.slice(5).trim();
        if (!raw || raw === '[DONE]') continue;
        const frame = JSON.parse(raw);
        const delta = frame?.choices?.[0]?.delta;
        if (!delta) continue;
        const reasoning = delta.reasoning_content || delta.reasoning;
        if (reasoning) yield { type: 'reasoning', delta: reasoning };
        if (delta.content) yield { type: 'token', delta: delta.content };
      }
    }
  }
}
