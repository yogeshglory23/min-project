import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h2 className="text-2xl font-bold tracking-wide">
          <Link to="/" className="hover:text-gray-200">
            JobBoard
          </Link>
        </h2>

        {/* Menu */}
        <ul className="hidden md:flex space-x-6 text-lg">
          <li>
            <Link
              to="/"
              className="hover:text-gray-200 transition duration-200"
            >
              Login
            </Link>
          </li>

          <li>
            <Link
              to="/home"
              className="hover:text-gray-200 transition duration-200"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/admin"
              className="hover:text-gray-200 transition duration-200"
            >
              Admin
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden focus:outline-none">
          <span className="text-3xl">☰</span>
        </button>

      </div>
    </nav>
  );
}
