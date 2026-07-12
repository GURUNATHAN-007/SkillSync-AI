import "./ActivityTimeline.css";
import {
  FaFileAlt,
  FaBriefcase,
  FaRobot,
  FaCertificate,
  FaCalendarCheck,
} from "react-icons/fa";

const activities = [
  {
    icon: <FaFileAlt />,
    title: "Resume Updated",
    description: "Your resume has been updated successfully.",
    time: "10 min ago",
    color: "blue",
  },
  {
    icon: <FaBriefcase />,
    title: "Applied for Google",
    description: "Frontend Developer • Bangalore",
    time: "1 hour ago",
    color: "green",
  },
  {
    icon: <FaRobot />,
    title: "ATS Score Improved",
    description: "Score increased from 78% to 85%",
    time: "Today",
    color: "purple",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Interview Scheduled",
    description: "Zoho • Tomorrow 10:00 AM",
    time: "Today",
    color: "orange",
  },
  {
    icon: <FaCertificate />,
    title: "Certificate Added",
    description: "AWS Cloud Practitioner",
    time: "Yesterday",
    color: "yellow",
  },
];

export default function ActivityTimeline() {
  return (
    <section className="timeline-card">
      <div className="timeline-header">
        <div>
          <h2>Recent Activity</h2>
          <p>Your latest career activities</p>
        </div>

        <button>View All</button>
      </div>

      <div className="timeline">
        {activities.map((activity, index) => (
          <div className="timeline-item" key={index}>
            <div className={`timeline-icon ${activity.color}`}>
              {activity.icon}
            </div>

            <div className="timeline-content">
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
            </div>

            <small>{activity.time}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
