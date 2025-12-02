import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(
        `https://692ac3db7615a15ff24d9de2.mockapi.io/jobs/${id}`
      );
      const data = await res.json();
      setJob(data);
    };
    fetchJob();
  }, [id]);

  if (!job) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-10 bg-white shadow rounded-lg mt-10">
      <h1 className="text-3xl font-bold">{job.title}</h1>
      <p className="text-gray-600">{job.company}</p>

      <div className="mt-4 text-gray-700">
        <p>📍 {job.location}</p>
        <p>💰 {job.salary}</p>
        <p>🏷️ {job.category}</p>
        <p>🕒 {job.jobType}</p>
      </div>

      <h3 className="mt-6 text-xl font-semibold">Description</h3>
      <p className="mt-2 text-gray-700">{job.description}</p>

      <h3 className="mt-6 text-xl font-semibold">Requirements</h3>
      <ul className="list-disc ml-6 mt-2">
        {job.requirements?.map((req, i) => (
          <li key={i}>{req}</li>
        ))}
      </ul>

      {/* ✅ BUTTONS */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Back
        </button>

        <button
          onClick={() => navigate(`/apply/${id}`)}
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default JobDetails;
