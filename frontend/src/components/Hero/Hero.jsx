import { FaCheckCircle, FaChartLine } from "react-icons/fa";

export default function Hero() {
  return (
    <div className="w-full rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-700 p-10 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Side */}
        <div>
          <h1 className="text-5xl font-extrabold text-white">Welcome Back,</h1>

          <h1 className="text-5xl font-extrabold text-white mt-2">Guru 
            
          </h1>

          <p className="text-cyan-100 text-xl mt-5">
            AI-powered Career Development Platform
          </p>

          {/* Progress */}
          <div className="mt-10">
            <div className="flex justify-between mb-3 text-white font-semibold">
              <span>Resume Completion</span>
              <span>85%</span>
            </div>

            <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
              <div className="bg-white h-full rounded-full w-[85%]"></div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-white mb-6">Today's Goal</h2>

          <div className="space-y-5">
            <div className="flex items-center gap-3 text-white text-lg">
              <FaCheckCircle className="text-green-300" />
              <span>Apply for 5 Jobs</span>
            </div>

            <div className="flex items-center gap-3 text-white text-lg">
              <FaCheckCircle className="text-green-300" />
              <span>Solve 2 Coding Problems</span>
            </div>

            <div className="flex items-center gap-3 text-white text-lg">
              <FaCheckCircle className="text-green-300" />
              <span>Improve Resume Score</span>
            </div>

            <div className="flex items-center gap-3 text-white text-lg">
              <FaCheckCircle className="text-green-300" />
              <span>Complete AWS Roadmap</span>
            </div>

            <div className="flex items-center gap-3 text-green-300 text-xl font-bold pt-3">
              <FaChartLine />
              Career Progress +18% this week
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
