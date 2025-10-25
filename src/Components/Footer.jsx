import React from "react";
import { Link } from "react-router";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 py-10 mt-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* Brand and About */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
          <div className="flex items-center space-x-3">
            <svg width="36" height="36" viewBox="0 0 512 512" fill="none">
              <circle cx="256" cy="256" r="256" fill="#818CF8" />
              <rect x="120" y="220" width="220" height="80" rx="20" fill="#E0E7FF" />
              <rect x="140" y="180" width="60" height="40" rx="10" fill="#fff" />
            </svg>
            <span className="text-xl font-bold text-gray-800">ToyTopia</span>
          </div>
          <p className="text-sm text-gray-500 max-w-sm">
            Discover joy, play, and imagination with our wide collection of toys. We connect families with trusted local toy sellers.
          </p>
        </div>

        {/* Quick/Legal Links */}
        <div className="flex flex-col items-center space-y-2 text-sm">
          <h3 className="text-base font-semibold text-gray-700 mb-2">Quick Links</h3>
          <Link to="/" className="hover:text-indigo-500 transition">Home</Link>
          <Link to="/myprofile" className="hover:text-indigo-500 transition">My Profile</Link>
          <Link to="/login" className="hover:text-indigo-500 transition">Login</Link>
          <Link to="/register" className="hover:text-indigo-500 transition">Register</Link>
          {/* Legal Links */}
          <Link to="/terms" className="hover:text-indigo-500 transition">Terms &amp; Conditions</Link>
          <Link to="/privacy" className="hover:text-indigo-500 transition">Privacy Policy</Link>
        </div>

        {/* Social & Contact */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-2">
          <h3 className="text-base font-semibold text-gray-700 mb-2">Stay Connected</h3>
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-blue-500 text-2xl transition">
              <FaFacebook />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-blue-500 text-2xl transition">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-red-500 text-2xl transition">
              <FaInstagram />
            </a>
            <a href="#" aria-label="GitHub" className="hover:text-black text-2xl transition">
              <FaGithub />
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Contact:{" "}
            <a href="mailto:support@toytopia.com" className="hover:text-indigo-500 underline">
              support@toytopia.com
            </a>
          </p>
        </div>
      </div>

      {/* Divider and Copyright */}
      <div className="border-t border-gray-100 mt-8 pt-6 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} ToyTopia. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
