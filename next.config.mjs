/** @type {import('next').NextConfig} */

// Short link for flyers and posts: trophycast.app/hwh -> the Hard Water Hunters sign-up page in the app.
// Temporary (307) on purpose, so the target can change later without browsers caching it forever.
const HWH_SIGN_UP = 'https://trophy-cast-mvp-v2.vercel.app/register?eventId=evt_hwh_20270206';

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/hwh', destination: HWH_SIGN_UP, permanent: false },
      { source: '/HWH', destination: HWH_SIGN_UP, permanent: false },
    ];
  },
};

export default nextConfig;
