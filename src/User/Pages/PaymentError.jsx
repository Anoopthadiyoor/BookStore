import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 px-5 py-12 text-gray-900">
      <section
        aria-labelledby="payment-error-title"
        className="w-full max-w-xl rounded-3xl border border-green-200 bg-white px-6 py-10 text-center shadow-xl shadow-gray-900/5 sm:px-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl font-semibold text-green-800"
        >
          !
        </div>

        <p className="mt-7 text-sm font-bold uppercase tracking-[0.25em] text-green-700">
          Payment not completed
        </p>
        <h1 id="payment-error-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          We couldn’t confirm your payment
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-gray-600">
          Your purchase wasn’t completed. Check your payment method or account before trying again.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/books"
            className="rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            Return to books
          </Link>
          <Link
            to="/"
            className="rounded-lg border border-green-300 px-6 py-3 font-semibold text-gray-900 transition hover:border-green-600 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
          >
            Go to home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default PaymentError
