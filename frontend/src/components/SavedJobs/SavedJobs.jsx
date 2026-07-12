import "./SavedJobs.css";

export default function SavedJobs({ savedJobs }) {
  return (
    <div className="saved-jobs-card">
      <div className="saved-header">
        <h2>❤️ Saved Jobs</h2>

        <span>{savedJobs.length}</span>
      </div>

      {savedJobs.length === 0 ? (
        <div className="empty-saved">
          <h3>No Saved Jobs</h3>

          <p>Save jobs to apply later.</p>
        </div>
      ) : (
        <div className="saved-list">
          {savedJobs.map((job) => (
            <div key={job.id} className="saved-item">
              <div>
                <h3>{job.title}</h3>

                <p>{job.company}</p>
              </div>

              <button>View</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
