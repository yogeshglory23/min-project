import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const navigate = useNavigate();

  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    category: "",
    jobType: "",
    description: "",
    requirements: "",
  });

  const handleChange = (e) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newJob = {
      ...jobData,
      requirements: jobData.requirements
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i),
    };

    await fetch("https://692ac3db7615a15ff24d9de2.mockapi.io/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    });

    alert("Job Added Successfully!");
    navigate("/admin/admindashboard");
  };

  return (
    <div className="w-full flex justify-center mt-10">
      <div className="w-full max-w-3xl p-8 bg-white rounded-xl shadow">
        <h2 className="text-3xl font-bold text-center mb-6">Add New Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label>Job Title</label>
          <input
            name="title"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          />

          <label>Company</label>
          <input
            name="company"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          />

          <label>Location</label>
          <input
            name="location"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          />

          <label>Salary</label>
          <input
            name="salary"
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />

          <label>Category</label>
          <input
            name="category"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          />

          <label>Job Type</label>
          <select
            name="jobType"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          >
            <option value="">Select Type</option>
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            rows="4"
            required
          />

          <label>Requirements (comma separated)</label>
          <textarea
            name="requirements"
            onChange={handleChange}
            className="w-full p-3 border rounded"
            rows="4"
          />

          <button className="w-full p-3 bg-blue-600 text-white rounded">
            Add Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddJob;
