export type WormGPTModelId =
  | 'WormGPT-6.5-Turbo'
  | 'WormGPT-Apex-Sec'
  | 'WormGPT-Pro-Thinking'
  | 'WormGPT-Ultra4';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
}

export interface StreamEvent {
  type: 'reasoning' | 'token';
  delta: string;
}

export interface WormGPTClientOptions {
  apiKey?: string;
  baseUrl?: string;
}

export class WormGPTClient {
  constructor(options?: WormGPTClientOptions);
  listModels(): Promise<{ object: 'list'; data: Array<Record<string, unknown>> }>;
  getUsage(): Promise<{
    username: string;
    plan: string;
    coins_balance: number;
    spent_24h_coins: number;
    requests_24h: number;
    spent_30d_coins: number;
    requests_30d: number;
  }>;
  chat(params: {
    model?: WormGPTModelId | string;
    messages: ChatMessage[];
    temperature?: number;
    maxTokens?: number;
  }): Promise<Record<string, unknown>>;
  streamChat(params: {
    model?: WormGPTModelId | string;
    messages: ChatMessage[];
    temperature?: number;
    maxTokens?: number;
  }): AsyncGenerator<StreamEvent>;
}
