import { useState, useEffect } from "react";
import SearchBar from "../components/searchbar";
import JobCard from "../components/jobcard";
import jobimage from "../assets/job.jpg"

export default function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await fetch("https://692ac3db7615a15ff24d9de2.mockapi.io/jobs");
      const data = await res.json();
      setJobs(data);
    };

    fetchJobs();
  }, []);

  const filtered = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="flex justify-center mb-6">
        <SearchBar onSearch={setSearch} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p className="text-gray-500 text-center col-span-full text-lg">
            No jobs found.
          
          </p>
        )}
      </div>
      <div>
        <img src={jobimage} alt="not found" />
      </div>
    </div>
  );
}