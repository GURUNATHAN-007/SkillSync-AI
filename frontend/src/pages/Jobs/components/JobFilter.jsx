import "./JobFilter.css";

export default function JobFilter({
  location,
  setLocation,
  jobType,
  setJobType,
  experience,
  setExperience,
  clearFilters,
}) {
  return (
    <aside className="job-filter-card">
      <div className="filter-head">
        <h2>Filters</h2>
        <button onClick={clearFilters}>Clear</button>
      </div>

      <div className="filter-group">
        <label>Location</label>
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">All locations</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Job Type</label>
        <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
          <option value="">All types</option>
          <option value="Full Time">Full Time</option>
          <option value="Internship">Internship</option>
          <option value="Part Time">Part Time</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Experience</label>
        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        >
          <option value="">Any experience</option>
          <option value="Fresher">Fresher</option>
          <option value="0-1">0-1 Years</option>
          <option value="1-3">1-3 Years</option>
          <option value="3+">3+ Years</option>
        </select>
      </div>
    </aside>
  );
}
