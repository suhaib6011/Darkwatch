import redis
import requests
from bs4 import BeautifulSoup
import bleach

# Redis connection
r = redis.Redis(host='localhost', port=6379, db=0)

# Tor proxy
proxies = {
    'http': 'socks5h://127.0.0.1:9150',
    'https': 'socks5h://127.0.0.1:9150'
}

while True:
    keyword = r.rpop('keywords')
    if not keyword:
        break
    keyword = keyword.decode()
    print(f"Scanning for keyword: {keyword}")

    url = "http://duckduckgogg42xjoc72x3sjasowoarfbgcmvfimaftt6twagswzczad.onion"
    response = requests.get(url, proxies=proxies, timeout=30)

    # HTML parsing
    soup = BeautifulSoup(response.text, 'html.parser')
    text = soup.get_text()

    # Sanitization
    clean_text = bleach.clean(text)

    # Keyword matching
    if keyword.lower() in clean_text.lower():
        # Extract snippet (50 chars before + after)
        idx = clean_text.lower().find(keyword.lower())
        start = max(idx - 50, 0)
        end = min(idx + len(keyword) + 50, len(clean_text))
        snippet = clean_text[start:end]
        print(f"MATCH FOUND for '{keyword}': {snippet}")