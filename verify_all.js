const https = require('https');

const SITE_URL = 'https://www.kiratinterior.com';

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    }).on('error', reject);
  });
}

async function verify() {
  console.log(`--- Starting Final SEO Audit for ${SITE_URL} ---`);
  
  // 1. Fetch Sitemap
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  let sitemapBody = '';
  try {
    const res = await get(sitemapUrl);
    sitemapBody = res.body;
  } catch (err) {
    console.error(`[✗] Failed to fetch sitemap: ${err.message}`);
    return;
  }

  const locRegex = /<loc>(.*?)<\/loc>/g;
  const urls = [];
  let match;
  while ((match = locRegex.exec(sitemapBody)) !== null) {
    urls.push(match[1]);
  }
  console.log(`[✓] Sitemap Parsed: Found ${urls.length} URLs`);

  // 2. Audit each page
  const internalLinks = new Set();
  const pagesData = {};

  for (const url of urls) {
    try {
      const { status, body } = await get(url);
      
      const hasTitle = /<title>.*?<\/title>/i.test(body);
      const hasDesc = /<meta[^>]*name="description"[^>]*>/i.test(body);
      const hasH1 = /<h1[^>]*>.*?<\/h1>/i.test(body);
      const hasCanonical = /<link[^>]*rel="canonical"[^>]*>/i.test(body);
      
      // Extract links
      const linkRegex = /href=["'](\/[^"']+|https:\/\/www\.kiratinterior\.com[^"']+)["']/g;
      let linkMatch;
      while ((linkMatch = linkRegex.exec(body)) !== null) {
        let link = linkMatch[1];
        if (link.startsWith('/')) {
          link = SITE_URL + link;
        }
        link = link.split('#')[0]; // remove hash
        internalLinks.add(link);
      }

      pagesData[url] = { status, hasTitle, hasDesc, hasH1, hasCanonical };
    } catch (err) {
      pagesData[url] = { status: 500, error: err.message };
    }
  }

  // 3. Report
  console.log('\n--- Page Audits ---');
  let orphanCount = 0;
  for (const url of urls) {
    const data = pagesData[url];
    if (data.status === 200) {
      const metaOk = data.hasTitle && data.hasDesc && data.hasH1 && data.hasCanonical;
      const isLinked = internalLinks.has(url);
      
      const statusStr = metaOk ? "OK" : "MISSING META";
      const orphanStr = isLinked ? "LINKED" : "ORPHAN";
      
      if (!isLinked && url !== SITE_URL + "/") {
        orphanCount++;
      }
      
      console.log(`[✓] ${url} - Status: 200 | Meta: ${statusStr} | Network: ${orphanStr}`);
    } else {
      console.log(`[✗] ${url} - Status: ${data.status} | ${data.error || ''}`);
    }
  }

  console.log('\n--- Final Results ---');
  console.log(`Total Pages Indexed in Sitemap: ${urls.length}`);
  if (orphanCount === 0) {
    console.log(`[✓] Orphan Pages: 0 (Perfect network integration)`);
  } else {
    console.log(`[✗] Orphan Pages: ${orphanCount}`);
  }
}

verify().catch(console.error);
