export default function Loading() {
  return <main className="mx-auto max-w-5xl px-5 py-14" aria-busy="true"><p role="status" className="mb-8 text-sm text-muted">Carregando a página…</p><div className="space-y-5 motion-safe:animate-pulse" aria-hidden="true"><div className="h-12 max-w-lg rounded-lg bg-ink/10" /><div className="h-5 max-w-2xl rounded bg-ink/5" /><div className="h-5 max-w-xl rounded bg-ink/5" /><div className="mt-12 h-64 rounded-xl border border-line bg-white" /></div></main>
}
