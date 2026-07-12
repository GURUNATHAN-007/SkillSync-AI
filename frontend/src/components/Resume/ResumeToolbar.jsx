export default function ResumeToolbar() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700 flex flex-wrap gap-4 justify-between items-center">
      <h1 className="text-3xl font-bold text-cyan-400">Resume Builder</h1>

      <div className="flex gap-3">
        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl text-white font-semibold">
          Save Resume
        </button>

        <button className="bg-purple-500 hover:bg-purple-600 px-5 py-3 rounded-xl text-white font-semibold">
          ATS Score
        </button>

        <button className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-xl text-white font-semibold">
          Download PDF
        </button>
      </div>
    </div>
  );
}
