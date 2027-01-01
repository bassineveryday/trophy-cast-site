/** @type {import('next').NextConfig} */

// Short link for flyers and posts: trophycast.app/hwh -> the Hard Water Hunters sign-up page in the app.
// Temporary (307) on purpose, so the target can change later without browsers caching it forever.
const HWH_SIGN_UP = 'https://trophy-cast-mvp-v2.vercel.app/register?eventId=evt_hwh_20270206';

// Short link for the Throwback January posts: trophycast.app/throwback -> the app's sign-up form, counted as throwback.
const THROWBACK_SIGN_UP = 'https://trophy-cast-mvp-v2.vercel.app/?signup=1&src=throwback';

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/hwh', destination: HWH_SIGN_UP, permanent: false },
      { source: '/HWH', destination: HWH_SIGN_UP, permanent: false },
      { source: '/throwback', destination: THROWBACK_SIGN_UP, permanent: false },
      // Retired 2026-12-23 (Tai): the Denver Bassmasters flyer said things that are not true. Old links land on
      // the home page. Its printed QR code went to the club's own site, never here. The flyer is in git history.
      { source: '/flyer/dbm', destination: '/', permanent: false },
      { source: '/flyer/dbm/print', destination: '/', permanent: false },
      // Retired 2026-12-12: old one-day juniors flyer (Trophy Cast is 13+ only).
      { source: '/flyer/dbm-juniors', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
