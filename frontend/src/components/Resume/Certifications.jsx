export default function Certifications() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-5">Certifications</h2>

      <input
        type="text"
        placeholder="Certification Name"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white mb-4"
      />

      <input
        type="text"
        placeholder="Organization"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />
    </div>
  );
}
