import {
  FaFileAlt,
  FaRobot,
  FaBriefcase,
  FaCode,
  FaRoad,
  FaMicrophone,
  FaCertificate,
  FaPaperPlane,
} from "react-icons/fa";

const cards = [
  {
    title: "Resume Score",
    value: "85%",
    icon: <FaFileAlt />,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "ATS Score",
    value: "81%",
    icon: <FaRobot />,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Job Matches",
    value: "42",
    icon: <FaBriefcase />,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Coding Streak",
    value: "15 Days",
    icon: <FaCode />,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Roadmap",
    value: "65%",
    icon: <FaRoad />,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Interviews",
    value: "12",
    icon: <FaMicrophone />,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Certificates",
    value: "8",
    icon: <FaCertificate />,
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Applications",
    value: "25",
    icon: <FaPaperPlane />,
    color: "from-teal-500 to-cyan-500",
  },
];

export default function DashboardCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-gradient-to-r ${card.color} rounded-2xl p-6 shadow-xl min-h-[140px] flex items-center justify-between`}
        >
          <div>
            <p className="text-white/80 text-sm font-semibold">{card.title}</p>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              {card.value}
            </h2>
          </div>

          <div className="text-5xl text-white/90">{card.icon}</div>
        </div>
      ))}
    </div>
  );
}
