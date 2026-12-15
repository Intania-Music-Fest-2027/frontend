import { BarChart3, Settings } from 'lucide-react'

export const ADMIN_CARD_WRAPPER_CLASS = 'drop-shadow-[4px_4px_0_var(--color-bg-deep)]'

export const ADMIN_CARD_SURFACE_CLASS =
  'bg-white text-bg-base [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]'

export const ADMIN_PORTAL_ITEMS = [
  {
    href: '/admin/dashboard',
    title: 'Dashboard',
    description: 'ยอดลงทะเบียน สัดส่วนผู้สมัคร และกราฟรายวัน',
    icon: BarChart3,
  },
  {
    href: '/admin/settings',
    title: 'Settings',
    description: 'ปิด/เปิดรอบการลงทะเบียน และหน้าต่าง ๆ ของเว็บไซต์',
    icon: Settings,
  },
] as const
