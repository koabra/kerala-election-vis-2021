/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fix for multiple lockfiles warning if needed, though usually harmless.
  // We can try disabling strict mode to see if it helps with white screen debugging.
  reactStrictMode: true,
};

export default nextConfig;
