export default function Experience() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-5">Experience</h2>

      <input
        type="text"
        placeholder="Company Name"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <input
        type="text"
        placeholder="Job Role"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <textarea
        placeholder="Describe your work experience"
        rows="4"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      ></textarea>
    </div>
  );
}
