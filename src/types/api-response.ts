// Error body the backend sends for every failed request (RFC 9457 problem + code).
export interface ApiFailure {
  title?: string
  status?: number
  detail?: string
  code: string
  errors?: ApiFieldError[]
}

export interface ApiFieldError {
  message?: string
  location?: string // e.g. "body.phone"
  value?: unknown
}

export function isApiFailure(error: unknown): error is ApiFailure {
  return typeof error === 'object' && error !== null && 'code' in error
}
