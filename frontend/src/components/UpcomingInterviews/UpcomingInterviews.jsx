const interviews = [
  {
    company: "Google",
    role: "Frontend Developer",
    date: "Tomorrow",
  },
  {
    company: "Amazon",
    role: "Cloud Engineer",
    date: "Friday",
  },
  {
    company: "Infosys",
    role: "Python Developer",
    date: "Next Week",
  },
];

export default function UpcomingInterviews() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg h-full">
      <h2 className="text-2xl font-bold text-white mb-6">
        📅 Upcoming Interviews
      </h2>

      <div className="space-y-5">
        {interviews.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition"
          >
            <h3 className="text-white font-semibold">{item.company}</h3>

            <p className="text-gray-400">{item.role}</p>

            <span className="text-cyan-400 text-sm">{item.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
