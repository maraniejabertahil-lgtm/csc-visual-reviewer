// Keep enabled: false while waiting for AdSense approval.
// Once phexamresult.com is approved, you can enable Offerwall inside
// AdSense -> Privacy & messaging -> Offerwall with metering = 1 page view.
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
