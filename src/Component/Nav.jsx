import { useState } from "react";
import { Link } from "react-router";
import nav_logo from "../assets/nav_logo.svg";
import { IoMdDownload } from "react-icons/io";
import { HiMenu, HiX } from "react-icons/hi"; // Hamburger & close icons
import "../App.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="text-black nav_mains py-4 bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <img
            width={40}
            height={40}
            src={nav_logo}
            alt="Logo"
            className="h-10 w-10 object-contain hover:scale-110 transition-transform duration-300"
          />
          <span className="text-xl font-bold hover:text-gray-500">Personal</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 nav_menu">
          <li>
            <Link to="/" className="text-black hover:text-gray-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-black hover:text-gray-600">
              About me
            </Link>
          </li>
          <li>
            <Link to="/skills" className="text-black hover:text-gray-600">
              Skills
            </Link>
          </li>
          <li>
            <Link to="/project" className="text-black hover:text-gray-600">
              Projects
            </Link>
          </li>
            <li>
            <Link to="/card" className="text-black hover:text-gray-600">
              Carditems
            </Link>
             <Link to="/checkout" className="text-black hover:text-gray-600">
              Checkout
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-black hover:text-gray-600">
              Contact me
            </Link>
          </li>
        </ul>

        {/* Desktop Resume Button */}
        <a
          href="/my-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume_btn hidden md:flex items-center bg-black text-white p-2 gap-1 rounded hover:bg-gray-800 transition-colors duration-300"
        >
          Resume <IoMdDownload />
        </a>

        {/* Hamburger Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle menu" className="focus:outline-none">
            {isOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col bg-white border-t border-gray-200 px-4 py-4 space-y-4">
          <li>
            <Link
              to="/"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              About me
            </Link>
          </li>
          <li>
            <Link
              to="/skills"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </Link>
          </li>
          <li>
            <Link
              to="/project"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              Contact me
            </Link>
          </li>
          <li>
            {/* Mobile Resume Button */}
            <a
              href="/alfiya-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center bg-black text-white p-2 gap-1 rounded hover:bg-gray-800 transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Resume <IoMdDownload />
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
