/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The PDF route launches Chromium. Its compressed binaries are read from disk
  // at runtime, so file tracing can't discover them and they must be listed.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  outputFileTracingIncludes: {
    "/api/resume.pdf": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
  images: {
    // Hosts allowed to serve images. Add your badge issuer here.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "images.credly.com" },
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};

module.exports = nextConfig;
