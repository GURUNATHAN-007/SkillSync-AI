import { useNavigate } from "react-router-dom";
import { FaAmazon, FaGoogle, FaMicrosoft } from "react-icons/fa";

import "./RecentApplications.css";

const jobs = [
  {
    id: 1,
    icon: <FaGoogle />,
    company: "Google",
    title: "Frontend Developer",
    role: "Frontend Developer",
    location: "Bangalore",
    salary: "₹18 LPA",
    status: "Interview",
    color: "blue",
    experience: "0-2 Years",
    job_type: "Full Time",
    skills: "React, JavaScript, HTML, CSS, REST API",
  },
  {
    id: 2,
    icon: <FaAmazon />,
    company: "Amazon",
    title: "Cloud Engineer",
    role: "Cloud Engineer",
    location: "Chennai",
    salary: "₹16 LPA",
    status: "Applied",
    color: "green",
    experience: "1-3 Years",
    job_type: "Full Time",
    skills: "AWS, EC2, S3, IAM, RDS, Lambda",
  },
  {
    id: 3,
    icon: <FaMicrosoft />,
    company: "Microsoft",
    title: "Python Developer",
    role: "Python Developer",
    location: "Hyderabad",
    salary: "₹20 LPA",
    status: "Review",
    color: "orange",
    experience: "0-2 Years",
    job_type: "Full Time",
    skills: "Python, Django, MySQL, REST API, Git",
  },
  {
    id: 4,
    icon: <FaGoogle />,
    company: "Zoho",
    title: "Full Stack Developer",
    role: "Full Stack Developer",
    location: "Chennai",
    salary: "₹12 LPA",
    status: "Selected",
    color: "purple",
    experience: "0-2 Years",
    job_type: "Full Time",
    skills: "React, JavaScript, Python, Django, MySQL",
  },
];

export default function RecentApplications() {
  const navigate = useNavigate();

  const openJob = (job) => {
    navigate(`/jobs/${job.id}`, {
      state: { job },
    });
  };

  return (
    <section className="recent-wrapper">
      <div className="recent-header">
        <div>
          <h2>Recent Applications</h2>
          <p>Your latest applied jobs</p>
        </div>

        <button onClick={() => navigate("/jobs")}>View All</button>
      </div>

      {jobs.map((job) => (
        <article className="job-card" key={job.id}>
          <div className="job-left">
            <div className="company-logo">{job.icon}</div>

            <div>
              <h3>{job.role}</h3>
              <p>
                {job.company} • {job.location}
              </p>
            </div>
          </div>

          <div className="job-right">
            <h4>{job.salary}</h4>

            <span className={job.color}>{job.status}</span>

            <button onClick={() => openJob(job)}>Open</button>
          </div>
        </article>
      ))}
    </section>
  );
}
