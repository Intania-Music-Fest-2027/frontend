export default function HomeLoading() {
  return (
    <main className="flex flex-1 justify-center bg-page-inner">
      <div
        className="flex w-full max-w-[430px] animate-pulse flex-col gap-6 px-5 pt-20 pb-28"
        aria-busy="true"
        aria-label="กำลังโหลด"
      >
        <div className="flex items-center justify-between border-b-2 border-bg-base/40 pb-3">
          <div className="h-14 w-24 bg-white/25" />
          <div className="h-12 w-36 bg-bg-base/40" />
        </div>
        <div className="h-10 w-44 bg-bg-base/40" />
        <div className="h-56 bg-white/30" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-11 bg-bg-base/40" />
          <div className="h-11 bg-white/30" />
        </div>
        <div className="h-24 bg-bg-base/40" />
      </div>
    </main>
  )
}
