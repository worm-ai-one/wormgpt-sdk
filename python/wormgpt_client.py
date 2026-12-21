"""Official Python client for the WormGPT OpenAI-compatible API (api.worm-ai.one)."""

from __future__ import annotations

import os
from typing import Any, Dict, List, Optional

import httpx


class WormGPTClient:
    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: str = "https://api.worm-ai.one/v1",
        timeout: float = 120.0,
    ) -> None:
        self.api_key = api_key or os.environ.get("WORMGPT_API_KEY", "")
        if not self.api_key:
            raise ValueError("WORMGPT_API_KEY is required (https://app.worm-ai.one/settings).")
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    def _headers(self) -> Dict[str, str]:
        return {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

    def list_models(self) -> Dict[str, Any]:
        with httpx.Client(timeout=self.timeout) as client:
            r = client.get(f"{self.base_url}/models", headers=self._headers())
            r.raise_for_status()
            return r.json()

    def get_usage(self) -> Dict[str, Any]:
        with httpx.Client(timeout=self.timeout) as client:
            r = client.get(f"{self.base_url}/usage", headers=self._headers())
            r.raise_for_status()
            return r.json()

    def chat(
        self,
        messages: List[Dict[str, Any]],
        model: str = "WormGPT-6.5-Turbo",
        temperature: float = 0.6,
        max_tokens: int = 4096,
    ) -> Dict[str, Any]:
        payload = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
            "stream": False,
        }
        with httpx.Client(timeout=self.timeout) as client:
            r = client.post(f"{self.base_url}/chat/completions", headers=self._headers(), json=payload)
            r.raise_for_status()
            data = r.json()
        msg = (data.get("choices") or [{}])[0].get("message", {})
        return {
            "model": data.get("model", model),
            "content": msg.get("content", ""),
            "reasoning": msg.get("reasoning_content") or msg.get("reasoning") or "",
            "usage": data.get("usage", {}),
        }
