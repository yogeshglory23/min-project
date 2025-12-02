import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !pass || !confirm) {
      alert("Please fill all fields!");
      return;
    }

    if (pass !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    // Save in localStorage (mock DB)
    const user = { email, password: pass };
    localStorage.setItem("jobUser", JSON.stringify(user));

    alert("Registration Successful!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 rounded-lg border border-gray-300 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPass(e.target.value)}
          className="w-full mb-4 px-4 py-2 rounded-lg border border-gray-300 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirm(e.target.value)}
          className="w-full mb-6 px-4 py-2 rounded-lg border border-gray-300 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold
          hover:bg-green-700 transition duration-200"
        >
          Register
        </button>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
