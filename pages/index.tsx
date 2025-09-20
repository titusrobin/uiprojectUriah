import React from "react";

export default function Home() {
  const backendUrl =
    process.env.NEXT_PUBLIC_API_BASE || "https://www.projecturiah.dev";

  return (
    <div className="flex min-h-screen text-white">
      {/* LEFT PANEL */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex flex-col justify-center items-center p-10">
        {/* Logo + Name */}
        <div className="flex items-center space-x-2 mb-8">
          <img src="/logo.svg" alt="logo" className="h-8 w-8" />
          <span className="text-xl font-semibold">no-name</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          The end of <span className="italic">one-size-fits-all</span>
        </h1>
        <p className="mb-10 text-center text-gray-300">
          AI for People-First Organizations
        </p>

        <div className="bg-indigo-900/60 p-8 rounded-xl w-full max-w-md shadow-xl">
          <button
            onClick={() =>
              (window.location.href = `${backendUrl}/api/auth/signin/google`)
            }
            className="w-full bg-white text-black font-medium py-2 px-4 rounded mb-4 flex items-center justify-center hover:bg-gray-100"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5 mr-2"
            />
            Continue with Google
          </button>

          <div className="text-center text-gray-400 mb-4">OR</div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Manual email sign-in can be added later
            }}
          >
            <input
              type="email"
              placeholder="Enter your personal or work email"
              className="w-full p-3 rounded text-black mb-4"
              disabled
            />
            <button
              type="submit"
              className="w-full bg-black py-2 rounded opacity-60 cursor-not-allowed"
              disabled
            >
              Continue with email
            </button>
          </form>

          <p className="text-xs text-center mt-4 text-gray-400">
            By continuing, you acknowledge that this platform is currently in Beta
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-b from-indigo-800 to-indigo-900 p-12 flex-col justify-center">
        <div className="space-y-6 max-w-md mx-auto text-black">
          <div className="bg-white/90 p-4 rounded-xl">
            No-name, can you check-in with Jake, see how he’s liking his new car?
            Wondering if we include the service guide too.
          </div>
          <div className="bg-white/90 p-4 rounded-xl">
            Here’s a draft, what do you think—keep the guide?
            <br /><br />
            Jake,
            <br />
            How’s your Cadillac treating you so far? We’re really hoping it’s been a treat.
            <br /><br />
            I took the liberty of attaching the service guide, just in case.
            Please know I'm here if you need any support along the way.
            <br /><br />
            Best,<br />
            Lindsey
          </div>
        </div>
      </div>
    </div>
  );
}
