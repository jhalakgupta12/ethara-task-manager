export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center overflow-hidden relative">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-[120px] opacity-20"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full blur-[120px] opacity-20"></div>

      {/* Main Card */}
      <div className="relative z-10 bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-[40px] p-12 w-[90%] max-w-3xl text-center">

        {/* Badge */}
        <div className="inline-block bg-white/20 text-white px-5 py-2 rounded-full text-sm font-medium mb-6">
          Ethara AI Full Stack Assessment
        </div>

        {/* Heading */}
        <h1 className="text-6xl font-extrabold text-white leading-tight mb-6">
          AI Team <br />
          Task Manager
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Manage projects, assign tasks, monitor productivity,
          and collaborate with your AI-powered team dashboard.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-5">

          <a
            href="/login"
            className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:scale-105 hover:bg-gray-200 transition duration-300"
          >
            Login
          </a>

          <a
            href="/register"
            className="border border-white text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-white hover:text-black transition duration-300"
          >
            Register
          </a>

        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14">

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h2 className="text-3xl font-bold text-white">
              50+
            </h2>

            <p className="text-gray-300 mt-2">
              Projects Managed
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h2 className="text-3xl font-bold text-white">
              120+
            </h2>

            <p className="text-gray-300 mt-2">
              Tasks Completed
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
            <h2 className="text-3xl font-bold text-white">
              99%
            </h2>

            <p className="text-gray-300 mt-2">
              Productivity Rate
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}