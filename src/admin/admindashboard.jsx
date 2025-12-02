import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
const navigate = useNavigate();
const [jobs, setJobs] = useState([]);
const [applications, setApplications] = useState([]);
const [showApplications, setShowApplications] = useState(false);

const fetchJobs = useCallback(async () => {
try {
const res = await fetch("https://692ac3db7615a15ff24d9de2.mockapi.io/jobs");
const data = await res.json();
setJobs(data);
} catch (error) {
console.error("Failed to fetch jobs:", error);
}
}, []);

const fetchApplications = useCallback(async () => {
try {
const res = await fetch("https://692d60a7e5f67cd80a4b3c78.mockapi.io/Applications");
const data = await res.json();
setApplications(data);
} catch (error) {
console.error("Failed to fetch applications:", error);
}
}, []);

useEffect(() => {
fetchJobs();
fetchApplications();
}, [fetchJobs, fetchApplications]);

return ( <div className="p-10"> <h2 className="text-3xl mb-6 font-bold text-center">Admin Dashboard</h2>

  <div className="flex justify-between mb-4">
    <div>
      <button
        onClick={() => navigate("/admin/addjob")}
        className="px-5 py-2 bg-blue-600 text-white rounded mr-2"
      >
        + Add Job
      </button>
      <button
        onClick={() => setShowApplications(!showApplications)}
        className="px-5 py-2 bg-green-600 text-white rounded"
      >
        {showApplications ? "Hide Applications" : "Show Applications"}
      </button>
    </div>
  </div>

  {showApplications ? (
    <div>
      <h3 className="text-2xl font-bold mb-4 text-center">Job Applications</h3>
      {applications.length === 0 ? (
        <p className="text-center text-gray-600">No applications found.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Job ID</th>
              <th className="p-3 border">Full Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Phone</th>
              <th className="p-3 border">Location</th>
              <th className="p-3 border">Qualifications</th>
              <th className="p-3 border">Experiences</th>
              <th className="p-3 border">Skills</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50">
                <td className="p-3 border">{app.id}</td>
                <td className="p-3 border">{app.jobId}</td>
                <td className="p-3 border">{app.fullname}</td>
                <td className="p-3 border">{app.email}</td>
                <td className="p-3 border">{app.phone}</td>
                <td className="p-3 border">{app.location}</td>
                <td className="p-3 border">{app.qualifications}</td>
                <td className="p-3 border">{app.experiences}</td>
                <td className="p-3 border">{app.skills}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  ) : (
    <div>
      {jobs.length === 0 ? (
        <p className="text-center text-gray-600">No jobs found.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Company</th>
              <th className="p-3 border">Location</th>
              <th className="p-3 border">Salary</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Type</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-gray-50">
                <td className="p-3 border">{job.id}</td>
                <td className="p-3 border">{job.title}</td>
                <td className="p-3 border">{job.company}</td>
                <td className="p-3 border">{job.location}</td>
                <td className="p-3 border">{job.salary}</td>
                <td className="p-3 border">{job.category}</td>
                <td className="p-3 border">{job.jobType}</td>
                <td className="p-3 border">
                  <button
                    onClick={() => navigate(`/admin/editjob/${job.id}`)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => navigate(`/admin/deletejob/${job.id}`)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )}
</div>
);
};

export default AdminDashboard;
