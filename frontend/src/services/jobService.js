import api from "./api";

// Get all jobs
export const getJobs = () => {
  return api.get("/jobs/");
};

// Get single job
export const getJob = (id) => {
  return api.get(`/jobs/${id}/`);
};
