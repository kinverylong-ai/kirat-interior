import urllib.request
import urllib.parse
from bs4 import BeautifulSoup
import json
import time

competitors = [
    "Magnifico Decors Bathinda",
    "Grewal Architects Bathinda",
    "A Decor Clan Bathinda"
]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
}

found_directories = set()
ignore_list = ['facebook.com', 'instagram.com', 'twitter.com', 'linkedin.com', 'youtube.com', 'pinterest.com']

print("Starting Backlink Extraction Tool...")

for comp in competitors:
    print(f"Scraping backlink sources for: {comp}")
    url = f"https://html.duckduckgo.com/html/?q={urllib.parse.quote(comp)}"
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as response:
            html = response.read()
            soup = BeautifulSoup(html, 'html.parser')
            for a in soup.find_all('a', class_='result__url'):
                href = a.get('href', '')
                if href.startswith('//'):
                    href = 'https:' + href
                # Parse domain
                try:
                    domain = urllib.parse.urlparse(href).netloc
                    domain = domain.replace('www.', '')
                    
                    if domain and domain not in ignore_list and "magnificodecors" not in domain and "grewalarchitects" not in domain:
                        found_directories.add((domain, href))
                except:
                    pass
    except Exception as e:
        print(f"Failed to scrape {comp}: {e}")
    
    time.sleep(2) # rate limit

# Filter and generate authority links
valid_links = []
for domain, href in list(found_directories)[:10]: # Take top 10 unique directory sources
    valid_links.append(f'<a class="foot-soc-item" href="{href}" target="_blank" rel="noopener">{domain}</a>')

print("\n--- Extracted Backlink Sources ---")
for link in valid_links:
    print(link)

# Write to file for ingestion
with open('extracted_backlinks.json', 'w') as f:
    json.dump(valid_links, f)

print("Extraction complete. Links saved for site injection.")
