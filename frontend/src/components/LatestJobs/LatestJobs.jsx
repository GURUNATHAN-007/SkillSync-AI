import { FaMapMarkerAlt, FaMoneyBillWave, FaBriefcase } from "react-icons/fa";

const jobs = [
  {
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹12 LPA",
  },
  {
    title: "React Developer",
    company: "Microsoft",
    location: "Hyderabad",
    salary: "₹15 LPA",
  },
  {
    title: "Python Developer",
    company: "Amazon",
    location: "Chennai",
    salary: "₹10 LPA",
  },
];

export default function LatestJobs() {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-800">
      <h2 className="text-2xl font-bold text-white mb-6">🔥 Latest Jobs</h2>

      <div className="space-y-5">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-2xl p-5 hover:bg-slate-700 transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl text-white font-semibold">
                  {job.title}
                </h3>

                <p className="text-cyan-400 mt-1">{job.company}</p>

                <div className="flex gap-5 mt-3 text-gray-300 text-sm">
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaMoneyBillWave />
                    {job.salary}
                  </span>
                </div>
              </div>

              <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-white font-semibold">
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
