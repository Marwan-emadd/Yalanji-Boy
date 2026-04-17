import React from "react";
import Styles from "./Navbar.module.css";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion } from "motion/react";
import logo from "../../assets/images/4f165e16-14a3-49ce-8034-4367e4edf7ee.jpg";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  let location = useLocation();
  return (
    <>
      <nav className="flex justify-between items-center mx-auto px-6 md:px-12 py-4 sticky top-0 z-50 opacity-95 bg-white">
        {/* Logo */}
        <div className="logo flex items-center gap-4 cursor-pointer">
          <Link to="/">
            <img
              src={logo}
              className=" w-12 h-12 md:w-15 md:h-15 border-2 border-[#5e421f] object-cover rounded-full transition-transform duration-300 hover:scale-110 hover:brightness-90 hover:delay-30 cursor-pointer"
              alt="logo"
            ></img>
          </Link>
          <h2 className="hidden md:block text-[#5e421f] text-lg md:text-xl font-semibold hover:text-[#699250] transition-transform duration-300 hover:scale-105">
            Yalanji Boy
          </h2>
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex justify-between mx-auto pr-20 gap-10  text-sm font-small">
          <li>
            <Link
              to="/"
              className={`text-[#5e421f] hover:text-[#699250] ${location.pathname === "/" ? "text-[#699250]" : ""}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={`text-[#5e421f] hover:text-[#699250] ${location.pathname === "/about" ? "text-[#699250]" : ""}`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/menu"
              className={`text-[#5e421f] hover:text-[#699250] ${location.pathname === "/menu" ? "text-[#699250]" : ""}`}
            >
              Menu
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`text-[#5e421f] hover:text-[#699250] ${location.pathname === "/contact" ? "text-[#699250]" : ""}`}
            >
              Contact
            </Link>
          </li>
        </ul>

        <svg
          className="w-7 h-7 text-gray-800 dark:text-[#5e421f] hover:text-[#699250] cursor-pointer"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z"
          />
        </svg>

        {/* Hamburger Button — mobile only */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#5e421f] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#5e421f] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#5e421f] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1" : ""}`}
          />
        </button>
      </nav>

      <hr className="border-[#5e421f]" />

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <motion.ul
          className="md:hidden flex flex-col items-center gap-5 py-5 bg-white text-sm border-b border-[#5e421f] sticky top-16 z-40 opacity-95 transition-transform duration-300 ease-in-out"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, ease: "easeIn" }}
        >
          <li>
            <Link
              to="/"
              className="text-[#5e421f] hover:text-[#699250]"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="text-[#5e421f] hover:text-[#699250]"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/menu"
              className="text-[#5e421f] hover:text-[#699250]"
              onClick={() => setMenuOpen(false)}
            >
              Menu
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="text-[#5e421f] hover:text-[#699250]"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
        </motion.ul>
      )}
    </>
  );
}
