/** Title area shared by every inner page. */
export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return <header className="page-head">
    <div className="wrap page-head-inner">
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
  </header>
}
