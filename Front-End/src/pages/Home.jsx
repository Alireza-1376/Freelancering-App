import { Link } from "react-router-dom"

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          به فریلنسری خوش آمدید
        </h1>
        <p className="mt-4 text-base text-gray-600 sm:text-lg">
          برای شروع همکاری وارد حساب کاربری خود شوید.
        </p>
        <Link
          to="/auth"
          className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          ورود به حساب کاربری
        </Link>
      </div>
    </main>
  )
}

export default Home;