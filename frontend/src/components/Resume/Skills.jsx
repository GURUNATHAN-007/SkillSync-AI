export default function Skills() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-5">Skills</h2>

      <textarea
        rows="4"
        placeholder="Example: Python, Django, React, AWS, MySQL"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      ></textarea>
    </div>
  );
}
