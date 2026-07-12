import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  FaUpload,
  FaFileAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaRobot,
} from "react-icons/fa";
import "./ATSResume.css";

export default function ATSResume() {
  const [fileName, setFileName] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);
      setAnalyzed(false);
    }
  };

  const analyzeResume = () => {
    if (!fileName) {
      alert("Please upload your resume first");
      return;
    }

    setAnalyzed(true);
  };

  return (
    <DashboardLayout>
      <div className="ats-page">
        <div className="ats-header">
          <div>
            <p>AI ATS CHECKER</p>
            <h1>ATS Resume Checker</h1>
            <span>
              Upload your resume and get an instant ATS score, missing keywords,
              and AI suggestions.
            </span>
          </div>
        </div>

        <div className="ats-layout">
          <div className="ats-upload-card">
            <div className="upload-icon">
              <FaUpload />
            </div>

            <h2>Upload Resume</h2>

            <p>Supported formats: PDF, DOCX</p>

            <label className="upload-box">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
              />

              <FaFileAlt />

              <span>{fileName || "Choose your resume file"}</span>
            </label>

            <button onClick={analyzeResume}>Analyze Resume</button>
          </div>

          <div className="ats-result-card">
            {!analyzed ? (
              <div className="empty-result">
                <FaRobot />
                <h2>ATS analysis will appear here</h2>
                <p>
                  Upload your resume and click Analyze Resume to view your
                  score.
                </p>
              </div>
            ) : (
              <>
                <div className="score-circle">
                  <h1>85%</h1>
                  <p>ATS Score</p>
                </div>

                <div className="ats-section">
                  <h2>Matched Keywords</h2>

                  <div className="keyword-list">
                    {["React", "Python", "Django", "AWS", "MySQL"].map(
                      (item) => (
                        <span className="good" key={item}>
                          <FaCheckCircle /> {item}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="ats-section">
                  <h2>Missing Keywords</h2>

                  <div className="keyword-list">
                    {["Docker", "CI/CD", "TypeScript", "REST API"].map(
                      (item) => (
                        <span className="bad" key={item}>
                          <FaTimesCircle /> {item}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="ai-suggestion-box">
                  <h2>AI Suggestions</h2>

                  <ul>
                    <li>Add measurable project achievements.</li>
                    <li>Include Docker and CI/CD if you know them.</li>
                    <li>Use more action verbs in project descriptions.</li>
                    <li>
                      Add role-specific keywords from the job description.
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
