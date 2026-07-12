import "./ResumePreview.css";

export default function ResumePreview({ resume }) {
  const skillList = resume.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  return (
    <div className="resume-preview-card">
      <div className="preview-header">
        <h1>{resume.name}</h1>
        <h3>{resume.role}</h3>

        <p>
          {resume.email} | {resume.phone} | {resume.location}
        </p>
      </div>

      <section>
        <h2>Professional Summary</h2>
        <p>{resume.summary}</p>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="preview-skills">
          {skillList.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section>
        <h2>Education</h2>
        <p>{resume.education}</p>
      </section>

      <section>
        <h2>Experience</h2>
        <p>{resume.experience}</p>
      </section>

      <section>
        <h2>Projects</h2>
        <p>{resume.projects}</p>
      </section>

      <section>
        <h2>Certificates</h2>
        <p>{resume.certificates}</p>
      </section>
    </div>
  );
}
