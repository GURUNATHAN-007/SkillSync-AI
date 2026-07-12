import "./ResumeForm.css";

export default function ResumeForm({ resume, handleChange }) {
  return (
    <div className="resume-form-card">
      <h2>Resume Details</h2>

      <div className="form-grid">
        <input
          name="name"
          value={resume.name}
          onChange={handleChange}
          placeholder="Full Name"
        />

        <input
          name="role"
          value={resume.role}
          onChange={handleChange}
          placeholder="Role / Title"
        />

        <input
          name="email"
          value={resume.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="phone"
          value={resume.phone}
          onChange={handleChange}
          placeholder="Phone"
        />

        <input
          name="location"
          value={resume.location}
          onChange={handleChange}
          placeholder="Location"
        />

        <textarea
          name="summary"
          value={resume.summary}
          onChange={handleChange}
          placeholder="Professional Summary"
        />

        <textarea
          name="skills"
          value={resume.skills}
          onChange={handleChange}
          placeholder="Skills"
        />

        <textarea
          name="education"
          value={resume.education}
          onChange={handleChange}
          placeholder="Education"
        />

        <textarea
          name="experience"
          value={resume.experience}
          onChange={handleChange}
          placeholder="Experience"
        />

        <textarea
          name="projects"
          value={resume.projects}
          onChange={handleChange}
          placeholder="Projects"
        />

        <textarea
          name="certificates"
          value={resume.certificates}
          onChange={handleChange}
          placeholder="Certificates"
        />
      </div>
    </div>
  );
}
