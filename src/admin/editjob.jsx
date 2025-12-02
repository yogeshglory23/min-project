import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  const fetchJob = useCallback(async () => {
    const res = await fetch(`https://692ac3db7615a15ff24d9de2.mockapi.io/jobs/${id}`);
    const data = await res.json();
    setJob(data);
  }, [id]);

  useEffect(() => {
    fetchJob();
  }, [fetchJob]);

  const updateJob = async (e) => {
    e.preventDefault();

    const updated = {
      ...job,
      requirements: job.requirements.split(",").map((i) => i.trim()),
    };

    await fetch(`https://692ac3db7615a15ff24d9de2.mockapi.io/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    alert("Job Updated!");
    navigate("/admin/admindashboard");
  };

  if (!job) return <p>Loading...</p>;

  return (
    <form className="max-w-xl mx-auto mt-10 space-y-6" onSubmit={updateJob}>
      <h2 className="text-3xl font-bold mb-5">Edit Job</h2>

      {/* Title */}
      <label>Job Title</label>
      <input
        className="w-full p-3 border rounded"
        value={job.title}
        onChange={(e) => setJob({ ...job, title: e.target.value })}
      />

      {/* Company */}
      <label>Company</label>
      <input
        className="w-full p-3 border rounded"
        value={job.company}
        onChange={(e) => setJob({ ...job, company: e.target.value })}
      />

      {/* Location */}
      <label>Location</label>
      <input
        className="w-full p-3 border rounded"
        value={job.location}
        onChange={(e) => setJob({ ...job, location: e.target.value })}
      />

      {/* Salary */}
      <label>Salary</label>
      <input
        className="w-full p-3 border rounded"
        value={job.salary}
        onChange={(e) => setJob({ ...job, salary: e.target.value })}
      />

      {/* Category */}
      <label>Category</label>
      <input
        className="w-full p-3 border rounded"
        value={job.category}
        onChange={(e) => setJob({ ...job, category: e.target.value })}
      />

      {/* Type */}
      <label>Job Type</label>
      <input
        className="w-full p-3 border rounded"
        value={job.jobType}
        onChange={(e) => setJob({ ...job, jobType: e.target.value })}
      />

      {/* Description */}
      <label>Description</label>
      <textarea
        className="w-full p-3 border rounded"
        rows={4}
        value={job.description}
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      />

      {/* Requirements */}
      <label>Requirements</label>
      <textarea
        className="w-full p-3 border rounded"
        rows={3}
        value={job.requirements}
        onChange={(e) => setJob({ ...job, requirements: e.target.value })}
      />

      <button className="w-full p-3 bg-blue-600 text-white rounded">
        Update Job
      </button>
    </form>
  );
};

export default EditJob;
