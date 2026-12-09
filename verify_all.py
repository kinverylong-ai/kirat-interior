import urllib.request
import urllib.parse
from bs4 import BeautifulSoup
import xml.etree.ElementTree as ET
import time

SITE_URL = "https://www.kiratinterior.com"
SITEMAP_URL = f"{SITE_URL}/sitemap.xml"

print(f"--- Starting Final SEO Audit for {SITE_URL} ---")

# 1. Fetch Sitemap
try:
    req = urllib.request.Request(SITEMAP_URL, headers={'User-Agent': 'Mozilla/5.0'})
    response = urllib.request.urlopen(req)
    sitemap_xml = response.read()
    root = ET.fromstring(sitemap_xml)
    urls = [elem.text for elem in root.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
    print(f"[✓] Sitemap Parsed: Found {len(urls)} URLs")
except Exception as e:
    print(f"[✗] Failed to fetch sitemap: {e}")
    exit(1)

# 2. Check each URL for status, metadata, and extract internal links
internal_links = set()
pages_data = {}

for url in urls:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        status = response.getcode()
        html = response.read()
        soup = BeautifulSoup(html, 'html.parser')
        
        # Meta checks
        title = soup.find('title')
        desc = soup.find('meta', attrs={'name': 'description'})
        h1 = soup.find('h1')
        canonical = soup.find('link', attrs={'rel': 'canonical'})
        
        # Extract links
        links_on_page = [urllib.parse.urljoin(url, a.get('href')) for a in soup.find_all('a', href=True)]
        
        for link in links_on_page:
            if link.startswith(SITE_URL):
                # normalize hash
                link_clean = link.split('#')[0]
                internal_links.add(link_clean)
        
        pages_data[url] = {
            'status': status,
            'title': bool(title and title.text),
            'desc': bool(desc and desc.get('content')),
            'h1': bool(h1 and h1.text),
            'canonical': bool(canonical and canonical.get('href') == url)
        }
        
    except Exception as e:
        pages_data[url] = {'status': 500, 'error': str(e)}

# 3. Report
print("\n--- Page Audits ---")
orphan_count = 0
for url, data in pages_data.items():
    if data.get('status') == 200:
        meta_ok = data['title'] and data['desc'] and data['h1'] and data['canonical']
        linked_to = url in internal_links
        
        status_str = "OK" if meta_ok else "MISSING META"
        orphan_str = "LINKED" if linked_to else "ORPHAN"
        
        if not linked_to and url != SITE_URL + "/": 
            orphan_count += 1
            
        print(f"[✓] {url} - Status: 200 | Meta: {status_str} | Network: {orphan_str}")
    else:
        print(f"[✗] {url} - Status: {data.get('status')} | {data.get('error','')}")

print("\n--- Final Results ---")
print(f"Total Pages Indexed in Sitemap: {len(urls)}")
if orphan_count == 0:
    print("[✓] Orphan Pages: 0 (Perfect network integration)")
else:
    print(f"[✗] Orphan Pages: {orphan_count}")
