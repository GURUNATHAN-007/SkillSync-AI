import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

import {
  FaArrowLeft,
  FaBriefcase,
  FaBuilding,
  FaCheckCircle,
  FaClock,
  FaHeart,
  FaMapMarkerAlt,
  FaRegHeart,
  FaRupeeSign,
  FaShareAlt,
} from "react-icons/fa";

import "./JobDetails.css";

const fallbackJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹18 LPA",
    experience: "0-2 Years",
    job_type: "Full Time",
    status: "Interview",
    description:
      "Google is looking for a Frontend Developer who can build fast, accessible and scalable web applications using modern frontend technologies.",
    skills: "React, JavaScript, HTML, CSS, REST API, Git",
    responsibilities: [
      "Build responsive and reusable React components.",
      "Integrate frontend applications with REST APIs.",
      "Collaborate with designers and backend developers.",
      "Improve application performance and accessibility.",
      "Write clean and maintainable code.",
    ],
    requirements: [
      "Strong knowledge of JavaScript and React.",
      "Understanding of HTML, CSS and responsive design.",
      "Basic knowledge of Git and REST APIs.",
      "Good problem-solving skills.",
    ],
  },
  {
    id: 2,
    title: "Cloud Engineer",
    company: "Amazon",
    location: "Chennai",
    salary: "₹16 LPA",
    experience: "1-3 Years",
    job_type: "Full Time",
    status: "Applied",
    description:
      "Amazon is hiring a Cloud Engineer to deploy, monitor and maintain reliable AWS cloud infrastructure.",
    skills: "AWS, EC2, S3, IAM, RDS, Lambda, CloudWatch",
    responsibilities: [
      "Deploy and manage applications on AWS.",
      "Configure EC2, S3, IAM and RDS services.",
      "Monitor cloud resources using CloudWatch.",
      "Troubleshoot infrastructure and deployment issues.",
      "Follow cloud security best practices.",
    ],
    requirements: [
      "Knowledge of major AWS services.",
      "Understanding of Linux and networking.",
      "Basic scripting knowledge.",
      "Good troubleshooting skills.",
    ],
  },
  {
    id: 3,
    title: "Python Developer",
    company: "Microsoft",
    location: "Hyderabad",
    salary: "₹20 LPA",
    experience: "0-2 Years",
    job_type: "Full Time",
    status: "Review",
    description:
      "Microsoft is looking for a Python Developer to build secure backend services and REST APIs.",
    skills: "Python, Django, MySQL, REST API, Git, Linux",
    responsibilities: [
      "Develop backend applications using Python and Django.",
      "Create and maintain REST APIs.",
      "Design database models and queries.",
      "Write reusable and testable code.",
      "Fix performance and security issues.",
    ],
    requirements: [
      "Strong Python fundamentals.",
      "Knowledge of Django or Django REST Framework.",
      "Understanding of SQL databases.",
      "Basic Linux and Git knowledge.",
    ],
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "Zoho",
    location: "Chennai",
    salary: "₹12 LPA",
    experience: "0-2 Years",
    job_type: "Full Time",
    status: "Selected",
    description:
      "Zoho is hiring a Full Stack Developer to build complete web applications using frontend and backend technologies.",
    skills: "React, JavaScript, Python, Django, MySQL, REST API",
    responsibilities: [
      "Develop frontend pages using React.",
      "Build backend APIs using Django.",
      "Integrate frontend and backend modules.",
      "Work with relational databases.",
      "Test and deploy web applications.",
    ],
    requirements: [
      "Knowledge of frontend and backend development.",
      "Experience with React and Python.",
      "Understanding of REST API integration.",
      "Strong debugging and problem-solving ability.",
    ],
  },
];

export default function JobDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [job, setJob] = useState(location.state?.job || null);
  const [loading, setLoading] = useState(!location.state?.job);
  const [saved, setSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const loadJob = async () => {
      if (location.state?.job) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://127.0.0.1:8000/api/jobs/${id}/`);

        if (!response.ok) {
          throw new Error("Backend job details not available");
        }

        const data = await response.json();
        setJob(data);
      } catch (error) {
        const fallbackJob = fallbackJobs.find(
          (item) => String(item.id) === String(id),
        );

        setJob(fallbackJob || null);
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id, location.state]);

  const skillList = job?.skills
    ? Array.isArray(job.skills)
      ? job.skills
      : job.skills.split(",").map((skill) => skill.trim())
    : [];

  const submitApplication = () => {
    setApplied(true);
    setShowApplyModal(false);
    setCoverLetter("");
  };

  const shareJob = async () => {
    const shareData = {
      title: job?.title,
      text: `${job?.title} at ${job?.company}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Job link copied!");
      }
    } catch (error) {
      console.log("Share cancelled");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="job-details-loading">Loading job details...</div>
      </DashboardLayout>
    );
  }

  if (!job) {
    return (
      <DashboardLayout>
        <div className="job-not-found">
          <h1>Job not found</h1>
          <button onClick={() => navigate("/jobs")}>Back to Jobs</button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="job-details-page">
        <button className="job-back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          Back
        </button>

        <section className="job-details-hero">
          <div className="job-company-logo">
            {job.company?.charAt(0)?.toUpperCase() || "C"}
          </div>

          <div className="job-hero-content">
            <span className="job-detail-status">{job.status || "Open"}</span>

            <h1>{job.title}</h1>

            <div className="job-company-line">
              <FaBuilding />
              {job.company}
            </div>

            <div className="job-meta-list">
              <span>
                <FaMapMarkerAlt />
                {job.location}
              </span>

              <span>
                <FaBriefcase />
                {job.experience || "Fresher"}
              </span>

              <span>
                <FaRupeeSign />
                {job.salary || "Not disclosed"}
              </span>

              <span>
                <FaClock />
                {job.job_type || "Full Time"}
              </span>
            </div>
          </div>

          <div className="job-hero-actions">
            <button
              className={`job-save-button ${saved ? "saved" : ""}`}
              onClick={() => setSaved((previous) => !previous)}
            >
              {saved ? <FaHeart /> : <FaRegHeart />}
              {saved ? "Saved" : "Save"}
            </button>

            <button className="job-share-button" onClick={shareJob}>
              <FaShareAlt />
              Share
            </button>

            <button
              className="job-apply-button"
              onClick={() => setShowApplyModal(true)}
              disabled={applied}
            >
              {applied ? "Applied Successfully" : "Apply Now"}
            </button>
          </div>
        </section>

        <section className="job-details-layout">
          <main className="job-main-content">
            <article className="job-detail-card">
              <h2>Job Description</h2>

              <p>
                {job.description ||
                  "This company is looking for a talented candidate to join its development team."}
              </p>
            </article>

            <article className="job-detail-card">
              <h2>Required Skills</h2>

              <div className="job-skill-list">
                {skillList.length > 0 ? (
                  skillList.map((skill) => <span key={skill}>{skill}</span>)
                ) : (
                  <p>Skills not specified.</p>
                )}
              </div>
            </article>

            <article className="job-detail-card">
              <h2>Responsibilities</h2>

              <ul>
                {(job.responsibilities || fallbackJobs[0].responsibilities).map(
                  (item, index) => (
                    <li key={index}>
                      <FaCheckCircle />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </article>

            <article className="job-detail-card">
              <h2>Requirements</h2>

              <ul>
                {(job.requirements || fallbackJobs[0].requirements).map(
                  (item, index) => (
                    <li key={index}>
                      <FaCheckCircle />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
            </article>
          </main>

          <aside className="job-details-sidebar">
            <div className="job-match-card">
              <p>AI Resume Match</p>
              <div className="match-score">92%</div>

              <div className="match-progress">
                <div style={{ width: "92%" }}></div>
              </div>

              <span>Excellent match for your profile</span>
            </div>

            <div className="job-summary-card">
              <h2>Job Summary</h2>

              <div>
                <span>Company</span>
                <strong>{job.company}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{job.location}</strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>{job.experience || "Fresher"}</strong>
              </div>

              <div>
                <span>Salary</span>
                <strong>{job.salary || "Not disclosed"}</strong>
              </div>

              <div>
                <span>Job Type</span>
                <strong>{job.job_type || "Full Time"}</strong>
              </div>
            </div>
          </aside>
        </section>

        {showApplyModal && (
          <div className="job-apply-overlay">
            <div className="job-apply-modal">
              <button
                className="job-modal-close"
                onClick={() => setShowApplyModal(false)}
              >
                ×
              </button>

              <h2>Apply for {job.title}</h2>

              <p>
                {job.company} • {job.location}
              </p>

              <label>Cover Letter</label>

              <textarea
                placeholder="Explain why you are suitable for this job..."
                value={coverLetter}
                onChange={(event) => setCoverLetter(event.target.value)}
              />

              <button
                className="job-submit-application"
                onClick={submitApplication}
              >
                Submit Application
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
