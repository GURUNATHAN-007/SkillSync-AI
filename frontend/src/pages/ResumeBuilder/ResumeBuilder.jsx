import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import "./ResumeBuilder.css";

export default function ResumeBuilder() {
  const [resume, setResume] = useState({
    name: "Gurunathan R",
    role: "Full Stack Developer | Cloud Engineer",
    email: "guru2303@gmail.com",
    phone: "9876543210",
    location: "Tamil Nadu, India",
    summary:
      "Aspiring Full Stack Developer and Cloud Engineer with skills in React, Django, AWS, MySQL, MongoDB and Python.",
    skills: "Python, Django, React, JavaScript, AWS, MySQL, MongoDB",
    education: "B.Tech Information Technology - IFET College of Engineering",
    experience:
      "Full Stack Development Intern - Built Django based web applications with authentication and database integration.",
    projects:
      "SkillSync AI - AI powered career platform. Online Library Management System - Django project.",
    certificates: "AWS Internship, Full Stack Development Internship",
  });

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <DashboardLayout>
      <div className="resume-builder-page">
        <div className="resume-builder-header">
          <div>
            <p>AI Resume Builder</p>
            <h1>Build Your Professional Resume</h1>
            <span>
              Edit your details on the left and see live resume preview on the
              right.
            </span>
          </div>

          <button onClick={() => window.print()}>Download PDF</button>
        </div>

        <div className="resume-builder-layout">
          <ResumeForm resume={resume} handleChange={handleChange} />
          <ResumePreview resume={resume} />
        </div>
      </div>
    </DashboardLayout>
  );
}
