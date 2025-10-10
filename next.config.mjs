import withPWA from 'next-pwa';

const isProd = process.env.NODE_ENV === 'production';

const withPWAConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: !isProd,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true
};

export default withPWAConfig(nextConfig);
