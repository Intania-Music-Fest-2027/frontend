export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-page-inner font-card">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pt-10 pb-14 sm:pt-14">
        {children}
      </main>
    </div>
  )
}
