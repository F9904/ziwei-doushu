/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  transpilePackages: ['lunar-javascript'],
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath: '/ziwei-doushu',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

module.exports = nextConfig;
