const activities = [
  {
    title: "Resume Updated",
    time: "2 hours ago",
  },
  {
    title: "Applied for Amazon",
    time: "5 hours ago",
  },
  {
    title: "Completed React Roadmap",
    time: "Yesterday",
  },
  {
    title: "ATS Score Improved",
    time: "2 Days ago",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg h-full">
      <h2 className="text-2xl font-bold text-white mb-6">📋 Recent Activity</h2>

      <div className="space-y-5">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b border-slate-700 pb-4"
          >
            <div>
              <h3 className="text-white font-semibold">{activity.title}</h3>

              <p className="text-gray-400 text-sm">{activity.time}</p>
            </div>

            <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
          </div>
        ))}
      </div>
    </div>
  );
}
