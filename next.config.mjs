/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/**' },
      { protocol: 'https', hostname: 'pixabay.com', pathname: '/**' },
      { protocol: 'https', hostname: 'cdn.pixabay.com', pathname: '/**' },
      { protocol: 'https', hostname: 'burst.shopify.com', pathname: '/**' },
      { protocol: 'https', hostname: 'kaboompics.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.stockvault.net', pathname: '/**' },
      { protocol: 'https', hostname: 'reshot.com', pathname: '/**' },
      { protocol: 'https', hostname: 'gratisography.com', pathname: '/**' },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default nextConfig;
