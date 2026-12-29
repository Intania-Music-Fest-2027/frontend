import type { paths } from './api.gen'

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete'
type Content<T, K extends string> = T extends { content: Record<K, infer B> } ? B : never

export type Api<
  P extends keyof paths,
  M extends Method & keyof paths[P] = 'get',
> = paths[P][M] extends {
  parameters: { query?: infer Q; path?: infer U }
  requestBody?: infer B
  responses: infer R
}
  ? {
      response: Content<R[keyof R], 'application/json'>
      body: Content<B, string>
      query: NonNullable<Q>
      params: NonNullable<U>
      error: Content<R[keyof R], 'application/problem+json'>
    }
  : never
