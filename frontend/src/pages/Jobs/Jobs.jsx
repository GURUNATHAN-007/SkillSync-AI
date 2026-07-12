import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

import JobCard from "./components/JobCard";
import SearchBar from "./components/SearchBar";
import JobFilter from "./components/JobFilter";
import SavedJobs from "../../components/SavedJobs/SavedJobs";

import "./Jobs.css";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [experience, setExperience] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://127.0.0.1:8000/api/jobs/");

      if (!response.ok) {
        throw new Error("Unable to load jobs");
      }

      const data = await response.json();
      setJobs(data);
    } catch (err) {
      setJobs([
        {
          id: 1,
          title: "Frontend Developer",
          company: "Google",
          location: "Bangalore",
          experience: "0-1 Years",
          salary: "₹12 LPA",
          job_type: "Full Time",
          skills: "React, JavaScript, HTML, CSS",
        },
        {
          id: 2,
          title: "Cloud Engineer",
          company: "Amazon",
          location: "Chennai",
          experience: "1-3 Years",
          salary: "₹16 LPA",
          job_type: "Full Time",
          skills: "AWS, EC2, S3, IAM",
        },
        {
          id: 3,
          title: "Python Developer",
          company: "Microsoft",
          location: "Hyderabad",
          experience: "0-1 Years",
          salary: "₹10 LPA",
          job_type: "Full Time",
          skills: "Python, Django, MySQL, REST API",
        },
      ]);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setJobType("");
    setExperience("");
  };

  const handleSaveJob = (job) => {
    const exists = savedJobs.find((item) => item.id === job.id);

    if (exists) return;

    setSavedJobs([...savedJobs, job]);
  };

  const filteredJobs = jobs.filter((job) => {
    const title = job.title || "";
    const company = job.company || "";
    const skills = job.skills || "";
    const jobLocation = job.location || "";
    const type = job.job_type || "";
    const exp = job.experience || "";

    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      company.toLowerCase().includes(search.toLowerCase()) ||
      skills.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = !location || jobLocation === location;
    const matchesType = !jobType || type === jobType;
    const matchesExperience = !experience || exp === experience;

    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  return (
    <DashboardLayout>
      <div className="jobs-page">
        <div className="jobs-header">
          <div>
            <p className="jobs-badge">AI Job Matching</p>

            <h1>Find Your Dream Job 🚀</h1>

            <p>
              Search jobs by role, company, skills, location and experience.
            </p>
          </div>

          <button className="refresh-btn" onClick={fetchJobs}>
            Refresh Jobs
          </button>
        </div>

        <div className="jobs-layout">
          <JobFilter
            location={location}
            setLocation={setLocation}
            jobType={jobType}
            setJobType={setJobType}
            experience={experience}
            setExperience={setExperience}
            clearFilters={clearFilters}
          />

          <div className="jobs-content">
            <SearchBar search={search} setSearch={setSearch} />

            <SavedJobs savedJobs={savedJobs} />

            {loading && <div className="loading">Loading jobs...</div>}

            {error && <div className="error">{error}</div>}

            {!loading && !error && filteredJobs.length === 0 && (
              <div className="empty">No jobs found</div>
            )}

            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} onSave={handleSaveJob} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
