import React from "react";
import { Link } from "react-router-dom"; 

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white text-xs">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
         
          <div className="text-start sm:text-left">
            <p className="mb-2">
              Copyright ©2025, The PNC Financial Services Group, Inc. All Rights Reserved |{" "}
              <Link className="underline hover:text-gray-300" to="#">Privacy Policy</Link> |{" "}
              <Link className="underline hover:text-gray-300" to="#">PNC General Disclosure</Link> |{" "}
              <Link className="underline hover:text-gray-300" to="#">pnc.com</Link>
            </p>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              Unauthorized access to this site is prohibited and is subject to criminal and civil penalties. All activity on this site is monitored and recorded, and your use of the site constitutes your consent to such monitoring and recording.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
