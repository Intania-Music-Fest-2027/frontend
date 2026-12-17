import { PageHeader } from '@/components/page-header'

export default function ProfileLoading() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-primary">
      <div className="relative mx-auto w-full max-w-[430px] pt-14 pb-28">
        <PageHeader title="โปรไฟล์" tag="PROFILE" />
        <div
          className="flex animate-pulse flex-col gap-10 px-5 pt-8"
          aria-busy="true"
          aria-label="กำลังโหลดข้อมูลโปรไฟล์"
        >
          <div className="flex flex-col">
            <div className="h-72 bg-white/30" />
            <div className="h-18 bg-bg-base/50" />
          </div>
          <div className="h-13 border-4 border-white/40 bg-white/10" />
        </div>
      </div>
    </main>
  )
}
