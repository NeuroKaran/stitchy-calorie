/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: For Capacitor mobile builds, re-enable `output: 'export'`
  // and deploy the API route separately on Vercel/Cloud Run.
  // For web-first development, we keep server mode to enable API routes.
  // output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
