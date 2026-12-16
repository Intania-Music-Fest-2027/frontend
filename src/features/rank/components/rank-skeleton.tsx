/** Loading placeholder for the group ranking list (matches GroupRankView's pending state). */
export function RankSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-4" aria-busy="true" aria-label="กำลังโหลด">
      <div className="h-22 bg-white/30" />
      <div className="grid grid-cols-2 gap-4">
        <div className="h-31 bg-bg-base/40" />
        <div className="h-31 bg-bg-base/40" />
      </div>
      <div className="mt-2 h-[600px] bg-bg-base/40" />
    </div>
  )
}
