import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaHeart,
  FaRegHeart,
  FaTimes,
} from "react-icons/fa";
import "./JobCard.css";

export default function JobCard({ job, onSave }) {
  const [saved, setSaved] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSave = () => {
    setSaved(!saved);

    if (!saved && onSave) {
      onSave(job);
    }
  };

  return (
    <>
      <div className="job-card-pro">
        <div className="job-card-top">
          <div className="company-avatar">{job.company?.charAt(0) || "C"}</div>

          <button className="save-btn" onClick={handleSave}>
            {saved ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>

        <h2>{job.title}</h2>

        <p className="company-name">{job.company}</p>

        <div className="job-info">
          <span>
            <FaMapMarkerAlt />
            {job.location}
          </span>

          <span>
            <FaBriefcase />
            {job.experience}
          </span>
        </div>

        <div className="job-tags">
          {job.skills
            ?.split(",")
            .slice(0, 4)
            .map((skill) => (
              <span key={skill}>{skill.trim()}</span>
            ))}
        </div>

        <div className="job-bottom">
          <div>
            <h3>{job.salary}</h3>
            <p>{job.job_type}</p>
          </div>

          <button className="apply-btn" onClick={() => setShowModal(true)}>
            Apply Now
          </button>
        </div>
      </div>

      {showModal && (
        <div className="apply-modal-overlay">
          <div className="apply-modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>
              <FaTimes />
            </button>

            <h2>Apply for {job.title}</h2>

            <p>
              {job.company} • {job.location}
            </p>

            <textarea placeholder="Why are you interested in this role?"></textarea>

            <button
              className="submit-apply"
              onClick={() => {
                alert("Application submitted successfully!");
                setShowModal(false);
              }}
            >
              Submit Application
            </button>
          </div>
        </div>
      )}
    </>
  );
}
