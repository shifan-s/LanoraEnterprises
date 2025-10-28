import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800  text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-400 to">Lanora Enterprises</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
          <Link to="/facilities" className="hover:text-yellow-400">Facilities</Link>
          <Link to="/services" className="hover:text-yellow-400">Services</Link>
          <Link to="/clients" className="hover:text-yellow-400">Clients</Link>
          <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
        </div>

        {/* Hamburger Button for Mobile */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900">
          <div className="container mx-auto px-6 py-4 flex flex-col space-y-3">
            <Link to="/" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/facilities" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>Facilities</Link>
            <Link to="/services" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/clients" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>Clients</Link>
            <Link to="/contact" className="hover:text-yellow-400" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
