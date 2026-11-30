import { isIP } from 'node:net';

function productionOrigin() {
  const value = process.env.SITE_ORIGIN?.trim();
  if (!value) return undefined;

  const url = new URL(value);
  const host = url.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (url.protocol !== 'https:' || url.username || url.password
    || url.pathname !== '/' || url.search || url.hash
    || !host.includes('.') || isIP(host)
    || /(?:^|\.)(localhost|local|test|invalid|example)$/.test(host)
    || /(?:^|\.)example\.(com|net|org)$/.test(host)) {
    throw new Error('SITE_ORIGIN must be the confirmed public HTTPS origin, without a path, query, or fragment.');
  }
  return url.origin;
}

export const siteOrigin = productionOrigin();
const indexing = process.env.SITE_INDEXABLE?.trim();

if (indexing && indexing !== '0' && indexing !== '1') {
  throw new Error('SITE_INDEXABLE must be 0 for previews or 1 for the public release.');
}
if (indexing === '1' && !siteOrigin) {
  throw new Error('SITE_INDEXABLE=1 requires the confirmed SITE_ORIGIN.');
}

export const siteIndexable = indexing === '1';
