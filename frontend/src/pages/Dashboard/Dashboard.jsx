import DashboardLayout from "../../layouts/DashboardLayout";

import Analytics from "../../components/Analytics/Analytics";
import RecentApplications from "../../components/RecentApplications/RecentApplications";
import JobTracker from "../../components/JobTracker/JobTracker";
import ActivityTimeline from "../../components/ActivityTimeline/ActivityTimeline";

import "./Dashboard.css";

import {
  FaFileAlt,
  FaRobot,
  FaBriefcase,
  FaCode,
  FaRoad,
  FaCertificate,
  FaCalendarAlt,
  FaArrowUp,
} from "react-icons/fa";

export default function Dashboard() {
  const stats = [
    ["Resume Score", "85%", "Excellent", <FaFileAlt />, "blue"],
    ["ATS Score", "81%", "Great", <FaRobot />, "purple"],
    ["Job Matches", "42", "New Matches", <FaBriefcase />, "green"],
    ["Coding Streak", "15 Days", "Keep Going", <FaCode />, "orange"],
  ];

  const jobs = [
    ["Frontend Developer", "Google • Bangalore", "95% Match"],
    ["Cloud Engineer", "Amazon • Chennai", "92% Match"],
    ["Python Developer", "Microsoft • Hyderabad", "90% Match"],
    ["Full Stack Developer", "Zoho • Chennai", "87% Match"],
  ];

  const suggestions = [
    "Improve resume keywords",
    "Practice React interview questions",
    "Apply to 5 matching jobs",
    "Complete AWS roadmap task",
  ];

  return (
    <DashboardLayout>
      <div className="pro-dashboard">
        {/* ================= HERO ================= */}

        <section className="pro-hero">
          <div>
            <p className="pro-badge">AI Career Workspace</p>

            <h1>Welcome back, Guru 👋</h1>

            <p>
              Manage your career from one AI-powered dashboard. Track resume
              score, ATS score, job applications, coding progress, interview
              preparation, certificates, and roadmap.
            </p>
          </div>

          <div className="pro-hero-art">
            <span>👨‍💻</span>
          </div>
        </section>

        {/* ================= STATS ================= */}

        <section className="pro-stats">
          {stats.map(([title, value, sub, icon, color]) => (
            <div className="pro-stat" key={title}>
              <div className={`pro-stat-icon ${color}`}>{icon}</div>

              <p>{title}</p>

              <h2>{value}</h2>

              <small>
                <FaArrowUp />
                {sub}
              </small>
            </div>
          ))}
        </section>

        {/* ================= ANALYTICS ================= */}

        <Analytics />

        {/* ================= RECENT APPLICATIONS ================= */}

        <RecentApplications />

        {/* ================= JOB TRACKER ================= */}

        <JobTracker />

        {/* ================= ACTIVITY TIMELINE ================= */}

        <ActivityTimeline />

        {/* ================= BOTTOM GRID ================= */}

        <section className="pro-grid">
          {/* Latest Jobs */}

          <div className="pro-card pro-wide">
            <div className="pro-card-head">
              <h2>Latest Job Matches</h2>

              <button>View All</button>
            </div>

            {jobs.map(([role, company, match]) => (
              <div className="pro-job" key={role}>
                <div>
                  <h3>{role}</h3>

                  <p>{company}</p>
                </div>

                <span>{match}</span>
              </div>
            ))}
          </div>

          {/* AI Suggestions */}

          <div className="pro-card">
            <h2>AI Suggestions</h2>

            {suggestions.map((item) => (
              <div className="pro-ai" key={item}>
                🤖 {item}
              </div>
            ))}
          </div>

          {/* Roadmap */}

          <div className="pro-card">
            <FaRoad className="pro-big-icon cyan" />

            <h2>Roadmap Progress</h2>

            <h3>65% Completed</h3>

            <div className="pro-progress">
              <div></div>
            </div>
          </div>

          {/* Interview */}

          <div className="pro-card">
            <FaCalendarAlt className="pro-big-icon purple" />

            <h2>Upcoming Interview</h2>

            <h3>Zoho Corporation</h3>

            <p>Tomorrow • 10:00 AM</p>
          </div>

          {/* Certificates */}

          <div className="pro-card">
            <FaCertificate className="pro-big-icon yellow" />

            <h2>Certificates</h2>

            <h3>8 Certificates</h3>

            <p>2 Added This Month</p>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
