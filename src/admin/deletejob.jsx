import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const DeleteJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const deleteJob = async () => {
      if (!id) return;

      try {
        await fetch(`https://692ac3db7615a15ff24d9de2.mockapi.io/jobs/${id}`, {
          method: "DELETE",
        });

        alert("Job Deleted Successfully!");
        navigate("/admin/admindashboard");
      } catch (err) {
        console.error(err);
        alert("Failed to delete job");
        navigate("/admin/admindashboard");
      }
    };

    deleteJob();
  }, [id, navigate]);

  return (
    <p className="text-center mt-10 text-xl">Deleting job...</p>
  );
};

export default DeleteJob;
