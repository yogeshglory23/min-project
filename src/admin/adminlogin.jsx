
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (user === "admin" && pass === "admin123") {
      navigate("/admin/admindashboard");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-6">Admin Login</h2>

        <input
          onChange={(e) => setUser(e.target.value)}
          placeholder="Username"
          className="w-full px-4 py-2 mb-4 border rounded-lg"
        />

        <input
          type="password"
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          className="w-full px-4 py-2 mb-6 border rounded-lg"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Login
        </button>
      </div>
    </div>
  );
}
