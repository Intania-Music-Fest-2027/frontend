import { isApiFailure, type ApiFailure } from '@/types/api-response' // React Query will resolve the throw.
import { env } from './env'

const DEFAULT_TIMEOUT_MS = 10_000

type RequestOptions = {
  method?: string
  headers?: Record<string, string>
  body?: unknown
  cookie?: string
  params?: Record<string, string | number | boolean | undefined | null>
  cache?: RequestCache
  next?: NextFetchRequestConfig
  signal?: AbortSignal
  timeoutMs?: number
}

function buildUrlWithParams(url: string, params?: RequestOptions['params']): string {
  if (!params) return url

  const filteredParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null),
  )

  if (Object.keys(filteredParams).length === 0) return url
  const queryString = new URLSearchParams(filteredParams as Record<string, string>).toString()
  const separator = url.includes('?') ? '&' : '?'

  return `${url}${separator}${queryString}`
}

function createRequestSignal(
  signal: AbortSignal | undefined,
  timeoutMs: number,
): AbortSignal | undefined {
  if (typeof AbortSignal === 'undefined' || typeof AbortSignal.timeout !== 'function') {
    return signal
  }
  const timeoutSignal = AbortSignal.timeout(timeoutMs)
  if (!signal) return timeoutSignal
  return typeof AbortSignal.any === 'function' ? AbortSignal.any([signal, timeoutSignal]) : signal
}

// Only auth cookies read by backend SessionMiddleware; avoid leaking unrelated frontend cookies.
const FORWARDED_COOKIES = ['imf_session', 'imf_signup'] as const

export async function getServerCookies(): Promise<string> {
  // True if client, False if server
  if (typeof window !== 'undefined') return ''

  try {
    // Dynamic import next/headers only on server-side
    const { cookies } = await import('next/headers')
    const cookieStore = await cookies()

    return FORWARDED_COOKIES.flatMap((name) => {
      const cookie = cookieStore.get(name)
      return cookie?.value ? [`${name}=${cookie.value}`] : []
    }).join('; ')
  } catch (error) {
    const { unstable_rethrow } = await import('next/navigation')
    unstable_rethrow(error)
    console.error('Failed to access cookies:', error)
    return ''
  }
}

async function fetchApi<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const {
    method = 'GET',
    headers = {},
    body,
    cookie,
    params,
    cache = 'no-store',
    next,
    signal,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  } = options

  // Get cookies from the request when running on server
  let cookieHeader = cookie
  if (typeof window === 'undefined' && !cookie) {
    cookieHeader = await getServerCookies()
  }

  const fullUrl = buildUrlWithParams(`${env.NEXT_PUBLIC_API_URL}${url}`, params)

  const isFormData = body instanceof FormData

  const response = await fetch(fullUrl, {
    method,
    headers: {
      ...(isFormData
        ? {}
        : {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          }),
      ...headers,
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
    },
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    credentials: 'include',
    cache,
    next,
    signal: createRequestSignal(signal, timeoutMs),
  })

  if (!response.ok) {
    let parsed: unknown
    try {
      parsed = await response.json()
    } catch {
      parsed = null
    }
    if (isApiFailure(parsed)) {
      throw { status: response.status, ...parsed }
    }
    throw {
      status: response.status,
      code: response.status === 401 ? 'UNAUTHORIZED' : `HTTP_${response.status}`,
      detail: response.statusText || 'Request failed',
    } satisfies ApiFailure
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return undefined as T
  }

  const text = await response.text()
  return text ? (JSON.parse(text) as T) : (undefined as T)
}

export const api = {
  get<T>(url: string, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'GET' })
  },
  post<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'POST', body })
  },
  put<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'PUT', body })
  },
  patch<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'PATCH', body })
  },
  delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return fetchApi<T>(url, { ...options, method: 'DELETE' })
  },
}
