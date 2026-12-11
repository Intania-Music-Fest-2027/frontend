import type { Gender, PickableUserType } from '@/services/api/signup'

export const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: 'male', label: 'ชาย' },
  { value: 'female', label: 'หญิง' },
  { value: 'lgbtq', label: 'LGBTQ+' },
  { value: 'unspecified', label: 'ไม่ระบุ' },
]

// Same list and order as the backend (rank.EngGroups).
export const ENG_GROUPS = [
  'A',
  'B',
  'C',
  'Dog',
  'E',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'M',
  'N',
  'P',
  'Q',
  'R',
  'S',
  'T',
] as const

export const ENG_GROUP_OPTIONS = ENG_GROUPS.map((group) => ({ value: group, label: group }))

export const USER_TYPE_OPTIONS: { value: PickableUserType; label: string }[] = [
  { value: 'chula_staff', label: 'บุคลากรจุฬาฯ' },
  { value: 'chula_alumni', label: 'ศิษย์เก่าจุฬาฯ' },
  { value: 'other', label: 'อื่น ๆ' },
]

// Last two digits of a Chula student ID.
const FACULTY_NAMES: Record<string, string> = {
  '20': 'บัณฑิตวิทยาลัย',
  '21': 'วิศวกรรมศาสตร์',
  '22': 'อักษรศาสตร์',
  '23': 'วิทยาศาสตร์',
  '24': 'รัฐศาสตร์',
  '25': 'สถาปัตยกรรมศาสตร์',
  '26': 'พาณิชยศาสตร์และการบัญชี',
  '27': 'ครุศาสตร์',
  '28': 'นิเทศศาสตร์',
  '29': 'เศรษฐศาสตร์',
  '30': 'แพทยศาสตร์',
  '31': 'สัตวแพทยศาสตร์',
  '32': 'ทันตแพทยศาสตร์',
  '33': 'เภสัชศาสตร์',
  '34': 'นิติศาสตร์',
  '35': 'ศิลปกรรมศาสตร์',
  '36': 'พยาบาลศาสตร์',
  '37': 'สหเวชศาสตร์',
  '38': 'จิตวิทยา',
  '39': 'วิทยาศาสตร์การกีฬา',
  '40': 'สำนักวิชาทรัพยากรการเกษตร',
}

export function facultyName(code: string): string {
  return FACULTY_NAMES[code] ?? `รหัสคณะ ${code}`
}

export const PDPA_TEXT =
  'ยินยอมให้ทีมงาน INTANIA MUSIC FEST เก็บและใช้ข้อมูลนี้เพื่อการลงทะเบียน การติดต่อ และการจัดงานครั้งนี้เท่านั้น'
