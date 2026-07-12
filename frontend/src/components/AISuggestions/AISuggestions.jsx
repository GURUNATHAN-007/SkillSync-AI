import { FaRobot, FaArrowUp, FaCode, FaAws, FaBriefcase } from "react-icons/fa";

const suggestions = [
  {
    icon: <FaArrowUp className="text-green-400 text-2xl" />,
    title: "Improve Resume Score",
    desc: "Add measurable achievements and project metrics.",
  },
  {
    icon: <FaCode className="text-cyan-400 text-2xl" />,
    title: "Practice Coding",
    desc: "Solve 2 DSA problems today.",
  },
  {
    icon: <FaAws className="text-orange-400 text-2xl" />,
    title: "AWS Roadmap",
    desc: "Complete EC2 and IAM modules.",
  },
  {
    icon: <FaBriefcase className="text-purple-400 text-2xl" />,
    title: "Recommended Jobs",
    desc: "12 new Full Stack Developer jobs found.",
  },
];

export default function AISuggestions() {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <FaRobot className="text-cyan-400 text-3xl" />
        <h2 className="text-2xl font-bold text-white">AI Career Suggestions</h2>
      </div>

      <div className="space-y-5">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-2xl p-5 hover:bg-slate-700 transition duration-300"
          >
            <div className="flex items-start gap-4">
              {item.icon}

              <div>
                <h3 className="text-white font-semibold text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-1">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
