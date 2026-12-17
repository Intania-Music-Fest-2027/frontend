import { BarChart3, Settings, Star } from 'lucide-react'

export const ADMIN_CARD_WRAPPER_CLASS = 'drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]'

export const ADMIN_CARD_SURFACE_CLASS =
  'bg-white text-bg-base [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]'

export const ADMIN_DASHED_DIVIDER_CLASS =
  'h-0.5 w-full border-0 bg-[repeating-linear-gradient(to_right,var(--color-bg-base)_0_8px,transparent_8px_16px)]'

export const ADMIN_PORTAL_ITEMS = [
  {
    href: '/admin/dashboard',
    tag: 'DASHBOARD',
    title: 'แดชบอร์ด',
    description: 'ยอดลงทะเบียน สัดส่วนผู้สมัคร และกราฟรายวัน',
    icon: BarChart3,
  },
  {
    href: '/admin/point-settings',
    tag: 'POINT SETTINGS',
    title: 'ตั้งค่า Point',
    description: 'ตั้งค่าแต้ม Invitation Code และดูอันดับผู้ชวนเพื่อน',
    icon: Star,
  },
  {
    href: '/admin/settings',
    tag: 'SETTINGS',
    title: 'ตั้งค่าระบบ',
    description: 'ปิด/เปิดรอบการลงทะเบียน และหน้าต่าง ๆ ของเว็บไซต์',
    icon: Settings,
  },
] as const
