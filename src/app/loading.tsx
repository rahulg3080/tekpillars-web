export default function LoadingSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto max-w-7xl px-6 py-20"
    >
      <div className="max-w-3xl animate-pulse space-y-4">
        <div className="h-4 w-44 rounded-full bg-slate-800" />
        <div className="h-11 w-full rounded-xl bg-slate-800/90 sm:w-4/5" />
        <div className="h-11 w-3/5 rounded-xl bg-slate-800/70" />
        <div className="space-y-2.5 pt-2">
          <div className="h-4 w-full rounded bg-slate-900" />
          <div className="h-4 w-5/6 rounded bg-slate-900" />
        </div>
        <div className="flex gap-4 pt-4">
          <div className="h-11 w-40 rounded-lg bg-slate-800" />
          <div className="h-11 w-36 rounded-lg bg-slate-900" />
        </div>
      </div>

      <div className="mt-20 grid animate-pulse gap-6 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-24 rounded-full bg-slate-800" />
              <div className="h-4 w-12 rounded bg-slate-800/70" />
            </div>
            <div className="h-6 w-3/4 rounded bg-slate-800" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-900" />
              <div className="h-3.5 w-5/6 rounded bg-slate-900" />
            </div>
            <div className="flex gap-2 pt-3">
              <div className="h-6 w-16 rounded-md bg-slate-800/80" />
              <div className="h-6 w-20 rounded-md bg-slate-800/80" />
              <div className="h-6 w-14 rounded-md bg-slate-800/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
