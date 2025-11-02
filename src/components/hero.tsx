// remove if using Vite/CRA

export default function Hero() {
  return (
  <div
  className="min-h-screen relative overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: "url('/banner.png')" }}
>
      {/* ===== Top Navigation ===== */}
      <header className="absolute top-0 left-0 w-full py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <div className="text-3xl font-extrabold text-gray-900">
            Ja<span className="text-orange-500">do</span>o
          </div>

          <nav className="hidden md:flex gap-10 items-center text-gray-700 text-sm font-medium">
            <a className="hover:text-orange-500">Destinations</a>
            <a className="hover:text-orange-500">Hotels</a>
            <a className="hover:text-orange-500">Flights</a>
            <a className="hover:text-orange-500">Bookings</a>
            <a className="hover:text-orange-500">Login</a>
            <button className="border border-gray-300 px-5 py-1.5 rounded-lg hover:bg-orange-50 text-gray-800 hover:text-orange-600 transition">
              Sign up
            </button>
            <span>EN  <sup>⌄</sup></span>
          </nav>
        </div>
      </header>

      {/* ===== Hero Section ===== */}
      <section className="max-w-7xl mx-auto px-6 pt-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* ===== Left Text ===== */}
        <div className="space-y-6">
          <p className="text-xs font-semibold tracking-wider text-orange-400">
            BEST DESTINATIONS AROUND THE WORLD
          </p>

          <h1 className="text-6xl font-extrabold text-gray-900 leading-tight relative z-10">
            Travel,{" "}
            <span className="relative inline-block">
              enjoy
              <svg width="200" height="20" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2 10C50 2 150 18 198 6"
                  stroke="#FF4D00"
                  stroke-width="6"
                  fill="none"
                  stroke-linecap="round"
                />
              </svg>
            </span>{" "}
            and live a new and full life
          </h1>

          <p className="text-gray-600 max-w-md text-base leading-relaxed">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate sell they
            west hard for the.
          </p>

          <div className="flex items-center gap-6 pt-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition">
              Find out more
            </button>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-600 transition">
              <div className="bg-red-400 w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M6 4l10 6-10 6V4z" />
                </svg>
              </div>
              <span className="font-medium text-gray-800">Play Demo</span>
            </div>
          </div>
        </div>

        {/* ===== Right Image ===== */}
        <div className="relative flex justify-center items-center">
          {/* big blue blob bg */}
          <div className="absolute w-[500px] h-[500px] bg-blue-200/50 rounded-[50%] top-0 right-0 blur-2xl"></div>

          {/* planes */}
          <img
            src="/plane-left.png"
            className="absolute -left-10 top-16 w-32 rotate-12"
            alt=""
          />
          <img
            src="/plane-right.png"
            className="absolute right-0 top-40 w-36 -rotate-6"
            alt=""
          />

          {/* main girl img */}
          <img
            src="/Traveller 1.png"
            alt="girl traveling"
            className="relative  w-[420px] "
          />
        </div>
      </section>
    </div>
  );
}
