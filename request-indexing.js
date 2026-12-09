const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
require('dotenv').config();

const SITE_URL = 'https://www.kiratinterior.com';
const INDEXNOW_KEY = '98db257c7e19488da87c126588dbca64';

// Helper to make HTTPS requests
function postJSON(urlStr, data) {
  return new Promise((resolve, reject) => {
    const url = new URL(urlStr);
    const payload = JSON.stringify(data);
    const options = {
      hostname: url.hostname,
      port: 443,
      path: url.pathname + url.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function get(urlStr) {
  return new Promise((resolve, reject) => {
    https.get(urlStr, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body }));
    }).on('error', reject);
  });
}

async function main() {
  console.log('--- Starting Multi-Engine SEO Indexing Sync ---');

  // 1. Read sitemap.xml to parse all URLs
  const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('Error: sitemap.xml not found at:', sitemapPath);
    process.exit(1);
  }

  const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  const locRegex = /<loc>(.*?)<\/loc>/g;
  const urls = [];
  let match;
  while ((match = locRegex.exec(sitemapContent)) !== null) {
    urls.push(match[1]);
  }

  if (urls.length === 0) {
    console.log('No URLs found in sitemap.xml');
    return;
  }

  console.log(`Parsed ${urls.length} URLs from sitemap.xml`);

  // 2. Submit to IndexNow (Bing, Yandex, etc.)
  console.log('\nSubmitting to IndexNow...');
  const indexNowPayload = {
    host: 'www.kiratinterior.com',
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urls
  };

  try {
    const res = await postJSON('https://api.indexnow.org/IndexNow', indexNowPayload);
    console.log(`IndexNow Submission Status: ${res.statusCode}`);
    if (res.statusCode === 200 || res.statusCode === 202) {
      console.log('✓ IndexNow submission successful!');
    } else {
      console.log(`✗ IndexNow failed: ${res.body}`);
    }
  } catch (err) {
    console.error('✗ IndexNow request failed:', err.message);
  }

  // 3. Submit Sitemap to Google Search Console via Ping
  console.log('\nPinging Google Search Console with Sitemap...');
  const googlePingUrl = `https://www.google.com/ping?sitemap=${encodeURIComponent(SITE_URL + '/sitemap.xml')}`;
  try {
    const res = await get(googlePingUrl);
    console.log(`Google Ping Status: ${res.statusCode}`);
    console.log('✓ Google Search Console pinged successfully!');
  } catch (err) {
    console.error('✗ Google ping failed:', err.message);
  }

  // 4. Submit to Google Indexing API (if key available)
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || path.join(__dirname, 'service-account.json');
  if (fs.existsSync(serviceAccountPath)) {
    console.log('\nGoogle Service Account key found. Authenticating Google Indexing API...');
    try {
      const { google } = require('googleapis');
      const auth = new google.auth.GoogleAuth({
        keyFile: serviceAccountPath,
        scopes: [
          'https://www.googleapis.com/auth/indexing',
          'https://www.googleapis.com/auth/webmasters'
        ]
      });
      const authClient = await auth.getClient();
      const indexing = google.indexing({
        version: 'v3',
        auth: authClient
      });

      console.log('Submitting URLs to Google Indexing API...');
      for (const url of urls) {
        try {
          const res = await indexing.urlNotifications.publish({
            requestBody: {
              url: url,
              type: 'URL_UPDATED'
            }
          });
          console.log(`✓ Submitted to Google Indexing API: ${url} (Status: ${res.status})`);
        } catch (err) {
          console.error(`✗ Failed to submit to Google Indexing API: ${url} -`, err.message);
        }
      }

      console.log('\nSubmitting Sitemap directly to Google Search Console...');
      try {
        const webmasters = google.webmasters({
          version: 'v3',
          auth: authClient
        });
        const sitemapRes = await webmasters.sitemaps.submit({
          siteUrl: 'https://www.kiratinterior.com/',
          feedpath: 'https://www.kiratinterior.com/sitemap.xml'
        });
        console.log(`✓ Sitemap submitted successfully to GSC! (Status: ${sitemapRes.status})`);
      } catch (err) {
        console.error(`✗ Failed to submit Sitemap to GSC:`, err.message);
      }
    } catch (err) {
      if (err.code === 'MODULE_NOT_FOUND') {
        console.log('Google Indexing API skipped: "googleapis" package not installed.');
        console.log('Run: npm install googleapis');
      } else {
        console.error('✗ Google Indexing API error:', err.message);
      }
    }
  } else {
    console.log('\nGoogle Indexing API skipped: service-account.json / GOOGLE_APPLICATION_CREDENTIALS not found.');
    console.log('Instructions: Download Google Service Account JSON key as "service-account.json" to enable Google Indexing API.');
  }

  console.log('\n--- Sync Complete ---');
}

main().catch(console.error);
