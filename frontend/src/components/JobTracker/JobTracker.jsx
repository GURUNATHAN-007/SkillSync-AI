import "./JobTracker.css";
import {
  FaGoogle,
  FaAmazon,
  FaMicrosoft,
  FaCheckCircle,
  FaClock,
  FaUserTie,
  FaGift,
} from "react-icons/fa";

const columns = [
  {
    title: "Applied",
    icon: <FaClock />,
    className: "applied",
    jobs: [
      {
        company: "Google",
        role: "Frontend Developer",
        logo: <FaGoogle />,
        date: "Applied today",
      },
      {
        company: "Infosys",
        role: "React Developer",
        logo: <FaUserTie />,
        date: "Applied yesterday",
      },
    ],
  },
  {
    title: "Review",
    icon: <FaCheckCircle />,
    className: "review",
    jobs: [
      {
        company: "Microsoft",
        role: "Python Developer",
        logo: <FaMicrosoft />,
        date: "Resume under review",
      },
    ],
  },
  {
    title: "Interview",
    icon: <FaUserTie />,
    className: "interview",
    jobs: [
      {
        company: "Zoho",
        role: "Full Stack Developer",
        logo: <FaUserTie />,
        date: "Tomorrow, 10:00 AM",
      },
    ],
  },
  {
    title: "Offer",
    icon: <FaGift />,
    className: "offer",
    jobs: [
      {
        company: "Amazon",
        role: "Cloud Engineer",
        logo: <FaAmazon />,
        date: "Offer pending",
      },
    ],
  },
];

export default function JobTracker() {
  return (
    <section className="tracker-wrapper">
      <div className="tracker-header">
        <div>
          <h2>Job Tracker</h2>
          <p>Track your application progress in one place</p>
        </div>

        <button>Add Application</button>
      </div>

      <div className="tracker-board">
        {columns.map((column) => (
          <div className="tracker-column" key={column.title}>
            <div className={`column-title ${column.className}`}>
              <span>{column.icon}</span>
              <h3>{column.title}</h3>
              <small>{column.jobs.length}</small>
            </div>

            <div className="column-jobs">
              {column.jobs.map((job, index) => (
                <div className="tracker-job-card" key={index}>
                  <div className="tracker-job-top">
                    <div className="tracker-logo">{job.logo}</div>

                    <div>
                      <h4>{job.company}</h4>
                      <p>{job.role}</p>
                    </div>
                  </div>

                  <div className="tracker-job-bottom">
                    <span>{job.date}</span>
                    <button>Open</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
