// Keep enabled: false while testing on Cloudflare Pages and waiting for AdSense approval.
// Once approved on your custom domain (or subdomain like reviewer.phexamresult.com),
// turn on Offerwall inside AdSense -> Privacy & messaging -> Offerwall
// with metering threshold = 1 page view (1 free taste first).
export const ADSENSE_CONFIG = {
  enabled: false,
  publisherId: '', // e.g., 'ca-pub-0000000000000000'
  excludedPaths: [
    '/',
    '/lectures',
    '/mock',
    '/about',
    '/privacy',
    '/terms',
    '/disclaimer',
  ],
};
