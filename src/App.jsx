import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import JobDetails from "./pages/jobdetails";
import ApplyJob from "./pages/applyjob";

import AdminLogin from "./admin/adminlogin";
import AdminDashboard from "./admin/admindashboard";
import AddJob from "./admin/addjob";
import EditJob from "./admin/editjob";
import DeleteJob from "./admin/deletejob";


function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<ApplyJob />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/admindashboard" element={<AdminDashboard />} />
        <Route path="/admin/addjob" element={<AddJob />} />
        <Route path="/admin/editjob/:id" element={<EditJob />} />
        <Route path="/admin/deletejob/:id" element={<DeleteJob />} />

      </Routes>

      <Footer />
    </div>
  );
}

export default App;
