import React from 'react';
import footer_logo from "../assets/footer_logo.svg";

function Footer() {
  return (
    <footer className="bg-black text-white py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-2 sm:mb-0">
            <img
              src={footer_logo}
              alt="footer-logo"
              className="hover:scale-110 transition-transform duration-300 cursor-pointer"
              width={24}
              height={24}
            />
            <span className="text-xl font-semibold">Personal</span>
          </div>
          <div className="text-sm">@ 2025-2026 Personal</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
