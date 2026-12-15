import { api } from '@/lib/api-client'
import { SettingsOutputBody, UpdateSettingsBody } from '@/types/admin/settings'

// Public endpoint; backend sets Cache-Control: public, max-age=5.
export const getSettings = (): Promise<SettingsOutputBody> => {
  return api.get('/v1/settings')
}

export const getAdminSettings = (): Promise<SettingsOutputBody> => {
  return api.get('/v1/admin/settings')
}

export const updateAdminSettings = (body: UpdateSettingsBody): Promise<SettingsOutputBody> => {
  return api.patch('/v1/admin/settings', body)
}
