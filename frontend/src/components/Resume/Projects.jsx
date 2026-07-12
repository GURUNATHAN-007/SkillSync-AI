export default function Projects() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-5">Projects</h2>

      <input
        type="text"
        placeholder="Project Title"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <textarea
        rows="4"
        placeholder="Project Description"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      ></textarea>

      <input
        type="text"
        placeholder="Technologies Used"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />
    </div>
  );
}
