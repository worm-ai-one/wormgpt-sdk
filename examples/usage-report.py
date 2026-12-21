"""Print live account balance and 24h/30d WormGPT Coin usage."""

from python.wormgpt_client import WormGPTClient

client = WormGPTClient()
usage = client.get_usage()
print(f"Account: {usage['username']} ({usage['plan']})")
print(f"Balance: {usage['coins_balance']:.4f} Coins")
print(f"24h:     {usage['spent_24h_coins']:.4f} Coins ({usage['requests_24h']} requests)")
print(f"30d:     {usage['spent_30d_coins']:.4f} Coins ({usage['requests_30d']} requests)")
