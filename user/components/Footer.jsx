import React from "react";

function Footer() {
  return (
    <footer className="bg-white border-t border-blue-100 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">
        
        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold text-blue-400">
            Legal Guide
          </h2>
          <p className="text-sm mt-2 text-gray-600">
            Know your rights. Stay informed. Stay protected.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold text-blue-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer">
              Home
            </li>
            <li className="hover:text-blue-400 cursor-pointer">
              Rights
            </li>
            <li className="hover:text-blue-400 cursor-pointer">
              Help
            </li>
            <li className="hover:text-blue-400 cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* RIGHTS */}
        <div>
          <h3 className="font-semibold text-blue-400 mb-3">
            Key Topics
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Women Safety</li>
            <li>Labour Rights</li>
            <li>Criminal Law</li>
            <li>Environment</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold text-blue-400 mb-3">
            Contact
          </h3>
          <p className="text-sm">Email: support@legalguide.com</p>
          <p className="text-sm mt-1">Phone: +91 9876543210</p>

          {/* SOCIAL */}
          <div className="flex gap-3 mt-4">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-400 hover:text-white cursor-pointer transition">
              F
            </div>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-400 hover:text-white cursor-pointer transition">
              T
            </div>
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-400 hover:text-white cursor-pointer transition">
              I
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-blue-100 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Legal Guide. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;