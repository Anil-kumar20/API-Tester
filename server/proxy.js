const express = require('express');
const fetch = require('node-fetch');
const dns = require('dns').promises;
const { URL } = require('url');
const router = express.Router();

const REQUEST_TIMEOUT_MS = parseInt(process.env.REQUEST_TIMEOUT_MS || '15000', 10);
const MAX_BODY_SIZE_BYTES = parseInt(process.env.MAX_BODY_SIZE_BYTES || '5242880', 10);

const PRIVATE_PATTERNS = [
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./
];

function isPrivateIp(ip) {
  return PRIVATE_PATTERNS.some(re => re.test(ip));
}

async function resolveAndCheck(hostname) {
  const records = await dns.lookup(hostname, { all: true });
  for (const r of records) {
    if (isPrivateIp(r.address)) throw new Error('Target resolves to a private IP — blocked (SSRF protection)');
  }
}

router.post('/', async (req, res) => {
  const { url, method = 'GET', headers = {}, params = {}, body } = req.body || {};
  if (!url) return res.status(400).json({ error: 'url is required' });

  let target;
  try {
    target = new URL(url);
  } catch (err) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  if (!['http:', 'https:'].includes(target.protocol)) {
    return res.status(400).json({ error: 'Only http/https allowed' });
  }

  try {
    await resolveAndCheck(target.hostname);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }

  if (params && typeof params === 'object') {
    Object.entries(params).forEach(([k, v]) => {
      if (v === null || v === undefined) return;
      target.searchParams.set(k, String(v));
    });
  }

  const upperMethod = (method || 'GET').toUpperCase();
  const fetchOptions = { method: upperMethod, headers: headers || {}, redirect: 'follow' };

  if (!['GET', 'HEAD'].includes(upperMethod)) {
    if (body && typeof body === 'object') {
      const raw = JSON.stringify(body);
      if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_SIZE_BYTES) {
        return res.status(413).json({ error: 'Request body too large' });
      }
      fetchOptions.body = raw;
      fetchOptions.headers['content-type'] = fetchOptions.headers['content-type'] || 'application/json';
    } else if (typeof body === 'string') {
      if (Buffer.byteLength(body, 'utf8') > MAX_BODY_SIZE_BYTES) {
        return res.status(413).json({ error: 'Request body too large' });
      }
      fetchOptions.body = body;
    }
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    fetchOptions.signal = controller.signal;

    const start = Date.now();
    const response = await fetch(target.toString(), fetchOptions);
    clearTimeout(timeout);
    const durationMs = Date.now() - start;

    const contentType = response.headers.get('content-type') || '';
    let responseBody;
    try {
      if (contentType.includes('application/json')) {
        responseBody = await response.json();
      } else {
        responseBody = await response.text();
      }
    } catch (err) {
      responseBody = await response.text().catch(() => null);
    }

    const result = {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      body: responseBody,
      durationMs
    };

    return res.json(result);
  } catch (err) {
    if (err.name === 'AbortError') {
      return res.status(504).json({ error: 'Request timed out' });
    }
    return res.status(500).json({ error: err.message || 'Proxy error' });
  }
});

module.exports = router;
