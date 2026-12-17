import type { NextConfig } from 'next'

const resolveApiProxyUrl = (): string | undefined => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim()
  const rawProxyUrl = process.env.API_PROXY_URL?.trim()

  if (!apiUrl && !rawProxyUrl) {
    throw new Error(
      'Set NEXT_PUBLIC_API_URL for direct mode or API_PROXY_URL for proxy mode. Neither is set.',
    )
  }

  if (!rawProxyUrl) return undefined

  if (apiUrl) {
    throw new Error(
      'NEXT_PUBLIC_API_URL and API_PROXY_URL are both set. Use one: with NEXT_PUBLIC_API_URL the browser bypasses the proxy.',
    )
  }

  let parsed: URL
  try {
    parsed = new URL(rawProxyUrl)
  } catch {
    throw new Error(`API_PROXY_URL must be an absolute http(s) URL. Got "${rawProxyUrl}".`)
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`API_PROXY_URL must be an absolute http(s) URL. Got "${rawProxyUrl}".`)
  }

  const vercelEnv = process.env.VERCEL_ENV
  if ((vercelEnv === 'production' || vercelEnv === 'preview') && parsed.protocol !== 'https:') {
    throw new Error(
      `API_PROXY_URL must use https when VERCEL_ENV is ${vercelEnv}. Got "${rawProxyUrl}".`,
    )
  }

  return rawProxyUrl.replace(/\/+$/, '')
}

const apiProxyUrl = resolveApiProxyUrl()

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    if (!apiProxyUrl) return []

    return [{ source: '/v1/:path*', destination: `${apiProxyUrl}/v1/:path*` }]
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
