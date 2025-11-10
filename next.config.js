const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const DuplicatePackageCheckerPlugin = require('duplicate-package-checker-webpack-plugin')

const nextConfig = {
  reactStrictMode: true,
  output: 'export',                    // Static site generation
  trailingSlash: true,                 // Required for Vercel static export
  images: {
    unoptimized: true,                 // Required when using output: 'export'
    domains: ['images.ctfassets.net', 'assets.darkroom.engineering'],
  },
  experimental: {
    optimizeCss: true,
    nextScriptWorkers: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV !== 'development',
  },
  eslint: {
    ignoreDuringBuilds: true,          // Remove after fixing unused vars
  },
  webpack: (config, { dir }) => {
    config.module.rules.push(
      {
        test: /\.svg$/,
        use: [
          {
            loader: '@svgr/webpack',
            options: {
              memo: true,
              dimensions: false,
              svgoConfig: {
                multipass: true,
                plugins: [
                  'removeDimensions',
                  'removeOffCanvasPaths',
                  'reusePaths',
                  'removeElementsByAttr',
                  'removeStyleElement',
                  'removeScriptElement',
                  'prefixIds',
                  'cleanupIDs',
                  {
                    name: 'cleanupNumericValues',
                    params: { floatPrecision: 1 },
                  },
                  {
                    name: 'convertPathData',
                    params: { floatPrecision: 1 },
                  },
                  {
                    name: 'convertTransform',
                    params: { floatPrecision: 1 },
                  },
                  {
                    name: 'cleanupListOfValues',
                    params: { floatPrecision: 1 },
                  },
                ],
              },
            },
          },
        ],
      },
      {
        test: /\.(graphql|gql)$/,
        include: [dir],
        exclude: /node_modules/,
        use: [
          {
            loader: 'graphql-tag/loader',
          },
        ],
      },
      {
        test: /\.(glsl|vs|fs|vert|frag)$/,
        use: ['raw-loader', 'glslify-loader'],
      }
    )

    config.plugins.push(new DuplicatePackageCheckerPlugin())

    return config
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
      ],
    },
  ],
  redirects: async () => [
    {
      source: '/home',
      destination: '/',
      permanent: true,
    },
  ],
}

// Apply only bundle analyzer
module.exports = withBundleAnalyzer(nextConfig)