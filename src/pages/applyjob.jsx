import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ApplyJobPage = () => {
  const { id } = useParams(); // job id
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    location: "",
    qualifications: "",
    experiences: "",
    skills: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Fetch job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(
          `https://692ac3db7615a15ff24d9de2.mockapi.io/jobs/${id}`
        );
        const data = await res.json();
        setJob(data);
      } catch (err) {
        console.error("Failed to fetch job:", err);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const MOCK_API_URL = `https://692d60a7e5f67cd80a4b3c78.mockapi.io/Applications`;

      const payload = { ...formData, jobId: id };
      await axios.post(MOCK_API_URL, payload);

      setSuccessMsg("Application Submitted Successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setErrorMsg("Failed to submit application.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!job) return <p className="text-center mt-20">Loading Job Details...</p>;

  return (
    <div className="max-w-3xl mx-auto p-8 mt-10">
      {/* Job Details */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h1 className="text-2xl font-bold">{job.title}</h1>
        <p className="text-gray-600">{job.company}</p>
        <div className="mt-2 text-gray-700">
          <p>📍 {job.location}</p>
          <p>💰 {job.salary}</p>
          <p>🏷️ {job.category}</p>
          <p>🕒 {job.jobType}</p>
        </div>
        <h3 className="mt-4 font-semibold">Description:</h3>
        <p>{job.description}</p>
      </div>

      {/* Application Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Apply for this Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="font-semibold">Full Name</label>
          <input
            name="fullname"
            className="w-full p-3 border rounded"
            value={formData.fullname}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Phone Number</label>
          <input
            name="phone"
            type="tel"
            className="w-full p-3 border rounded"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Email Address</label>
          <input
            name="email"
            type="email"
            className="w-full p-3 border rounded"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Location</label>
          <input
            name="location"
            className="w-full p-3 border rounded"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Qualifications</label>
          <textarea
            name="qualifications"
            className="w-full p-3 border rounded"
            rows="3"
            value={formData.qualifications}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Experiences</label>
          <textarea
            name="experiences"
            className="w-full p-3 border rounded"
            rows="3"
            value={formData.experiences}
            onChange={handleChange}
            required
          />

          <label className="font-semibold">Skills</label>
          <textarea
            name="skills"
            className="w-full p-3 border rounded"
            rows="3"
            value={formData.skills}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-white rounded ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>

          {errorMsg && <p className="text-red-600 text-center">{errorMsg}</p>}
          {successMsg && (
            <p className="text-green-600 text-center">{successMsg}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ApplyJobPage;
