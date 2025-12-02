import React from "react";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow p-5 rounded-lg">
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p className="text-gray-600">{job.company}</p>

      <div className="mt-3 text-sm text-gray-700">
        <p>📍 {job.location}</p>
        <p>💰 {job.salary}</p>
        <p>🏷️ {job.category}</p>
        <p>🕒 {job.jobType}</p>
      </div>

      <button
        onClick={() => navigate(`/job/${job.id}`)}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        View Details
      </button>
    </div>
  );
};

export default JobCard;
