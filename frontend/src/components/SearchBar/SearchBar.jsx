import { FaSearch } from "react-icons/fa";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative mb-8">
      <FaSearch className="absolute left-5 top-4 text-gray-400" />

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-slate-900 rounded-xl border border-slate-700 py-3 pl-12 pr-5 text-white outline-none focus:border-cyan-500"
      />
    </div>
  );
}
