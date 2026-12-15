import { useState } from 'react'

function App() {
  const [query, setQuery] = useState('')

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="text-lg font-bold text-slate-900">
            Oregon Legislative Explorer
          </a>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            MVP
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-700">
            Public legislative information
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Explore Oregon legislation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Search bills and browse legislative sessions and committee activity.
          </p>
        </div>

        <form
          className="mt-8 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_180px_180px_auto]"
          onSubmit={(event) => event.preventDefault()}
        >
          <div>
            <label htmlFor="bill-search" className="mb-1 block text-sm font-medium text-slate-700">
              Keyword or bill number
            </label>
            <input
              id="bill-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Housing, HB 1234"
              className="h-11 w-full rounded-md border border-slate-300 px-3 text-slate-950 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          <div>
            <label htmlFor="session" className="mb-1 block text-sm font-medium text-slate-700">
              Session
            </label>
            <select id="session" className="h-11 w-full rounded-md border border-slate-300 bg-white px-3">
              <option>Latest session</option>
            </select>
          </div>
          <div>
            <label htmlFor="committee" className="mb-1 block text-sm font-medium text-slate-700">
              Committee
            </label>
            <select id="committee" className="h-11 w-full rounded-md border border-slate-300 bg-white px-3">
              <option>All committees</option>
            </select>
          </div>
          <button
            type="submit"
            className="h-11 self-end rounded-md bg-emerald-800 px-5 font-semibold text-white hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
          >
            Search
          </button>
        </form>

        <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
          Search is ready for API integration. Enter a keyword or bill number to begin implementation.
        </div>
      </section>
    </main>
  )
}

export default App
