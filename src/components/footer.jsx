import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Logo Section */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">JobBoard</h2>
          <p>Your gateway to exciting career opportunities.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/" className="hover:text-white transition">Jobs</a></li>
            <li><a href="/admin" className="hover:text-white transition">Admin Panel</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Contact Us</h3>
          <p>Email: <span className="hover:text-white transition cursor-pointer">yogeshglory@gmail.com</span></p>
          <p>Phone: +91 6374110118</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} JobBoard. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
