export default function Education() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-5">Education</h2>

      <input
        type="text"
        placeholder="College / University"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <input
        type="text"
        placeholder="Degree / Course"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <input
        type="text"
        placeholder="Year"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />
    </div>
  );
}
