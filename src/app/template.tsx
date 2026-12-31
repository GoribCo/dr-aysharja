/** Remounted on every page change, so phones can animate the new page in like an app screen. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>
}
