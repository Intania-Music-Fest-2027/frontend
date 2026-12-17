/** Loading placeholder for the point history page content. */
export function PointsHistorySkeleton() {
  return (
    <div
      className="flex animate-pulse flex-col gap-6 px-5 pt-6"
      aria-busy="true"
      aria-label="กำลังโหลด"
    >
      <div className="h-[196px] bg-white/30" />
      <div className="grid grid-cols-4 gap-2">
        <div className="h-11 bg-white/30" />
        <div className="h-11 bg-bg-base/40" />
        <div className="h-11 bg-bg-base/40" />
        <div className="h-11 bg-bg-base/40" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="h-6 w-28 bg-white/25" />
        <div className="h-60 bg-bg-base/40" />
      </div>
    </div>
  )
}
