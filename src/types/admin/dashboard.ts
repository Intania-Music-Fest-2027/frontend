export type GenderKey = 'male' | 'female' | 'lgbtq' | 'unspecified'

export type FacultyKey = 'none' | (string & {})

export type YearKey = 'none' | (string & {})

export interface Bucket<K extends string = string> {
  key: K
  count: number
}

export interface DailySignUp {
  date: string
  count: number
}

export interface DashboardOutputBody {
  total: number
  invited: number
  target: number
  by_gender: Bucket<GenderKey>[] | null
  by_year: Bucket<YearKey>[] | null
  by_faculty: Bucket<FacultyKey>[] | null
  daily: DailySignUp[] | null
}
