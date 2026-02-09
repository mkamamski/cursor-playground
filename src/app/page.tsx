export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl shadow-slate-900/60">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Next.js Scaffold
        </p>
        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
          Your new Next.js app is ready
        </h1>
        <p className="mb-6 text-sm text-slate-300 sm:text-base">
          This project was scaffolded with TypeScript, App Router, Tailwind CSS, and an{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-emerald-300">
            @/*
          </code>{" "}
          import alias.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-300">
            next dev
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-200">
            TypeScript
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-200">
            Tailwind CSS
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-200">
            App Router
          </span>
        </div>
      </div>
    </main>
  );
}
