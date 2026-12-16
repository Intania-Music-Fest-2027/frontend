type Props = {
  /** Thai page title. */
  title: string
  /** English tag on the right, e.g. "GROUP RANK". */
  tag: string
}

/** Title row of the tab pages in the Figma redesign: Thai title, English tag with a slanted edge. */
export function PageHeader({ title, tag }: Props) {
  return (
    <div className="flex items-center justify-between gap-2 border-b-2 border-bg-base px-5 py-4">
      <h1 className="font-card text-[32px] leading-[1.2] font-semibold whitespace-nowrap text-white">
        {title}
      </h1>
      <p className="flex font-display leading-[1.2] font-bold tracking-[0.04em] text-white">
        <span aria-hidden className="w-2 bg-bg-base [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        <span className="flex h-11 items-center bg-bg-base p-3">{tag}</span>
      </p>
    </div>
  )
}
