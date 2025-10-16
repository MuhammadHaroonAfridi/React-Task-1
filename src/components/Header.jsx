import React from "react";
import { HelpCircle, Globe, ChevronDown } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Header() {
  return (
    <header className="bg-white dark:bg-pnc-dark-gray shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
        
          <img src={logo} alt="PNC Logo" className="h-8 w-auto" />

       
          <div className="flex items-center space-x-6 text-blue-600 text-sm">
           
            <div className="flex items-center space-x-1 cursor-pointer">
              <div className="p-2 rounded-full border border-blue-600 flex items-center justify-center">
                <HelpCircle size={17} color="#0079C1" />
              </div>
              <span className="font-medium">Support</span>
              <ChevronDown size={14} color="#0079C1" />
            </div>

            
            <div className="flex items-center space-x-1 cursor-pointer">
              <div className="p-2 rounded-full border border-blue-600 flex items-center justify-center">
                <Globe size={17} color="#0079C1" />
              </div>
              <span className="font-medium">English</span>
              <ChevronDown size={14} color="#0079C1" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
