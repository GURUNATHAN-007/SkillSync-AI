import { FaMapMarkerAlt, FaMoneyBillWave, FaClock } from "react-icons/fa";

export default function JobCard({ job }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition duration-300 shadow-lg">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white">{job.title}</h2>

          <p className="text-cyan-400 mt-1">{job.company}</p>
        </div>

        <span className="bg-cyan-500 px-3 py-1 rounded-full text-sm">
          {job.job_type}
        </span>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3 text-gray-300">
          <FaMapMarkerAlt />
          {job.location}
        </div>

        <div className="flex items-center gap-3 text-green-400">
          <FaMoneyBillWave />
          {job.salary}
        </div>

        <div className="flex items-center gap-3 text-yellow-400">
          <FaClock />
          {job.experience}
        </div>
      </div>

      <button className="mt-8 w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-bold">
        Apply Now
      </button>
    </div>
  );
}
