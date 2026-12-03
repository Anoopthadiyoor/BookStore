import { FaBookOpen } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 px-6 py-16 text-gray-900">
      <section className="w-full max-w-2xl rounded-3xl border border-green-200 bg-white px-7 py-12 text-center shadow-xl shadow-gray-900/5 sm:px-12 sm:py-16">
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
          <FaBookOpen aria-hidden="true" className="text-3xl" />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-green-700">Error 404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          This page is off the shelf
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-gray-600">
          We couldn’t find the page you were looking for. It may have moved, or the address might be incorrect.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            Back to home
          </Link>
          <Link
            to="/books"
            className="rounded-lg border border-green-300 px-6 py-3 font-semibold text-gray-900 transition hover:border-green-600 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            Browse books
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Pnf
