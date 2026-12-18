import type { NextConfig } from 'next';

/**
 * Static export for GitHub Pages.
 * - User site (repo named <user>.github.io): leave NEXT_PUBLIC_BASE_PATH empty.
 * - Project site (e.g. github.com/ntswambeni/portfolio): set it to "/portfolio".
 * The GitHub Actions workflow sets this automatically.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
