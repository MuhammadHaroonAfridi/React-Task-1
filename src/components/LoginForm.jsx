import React from "react";

export default function LoginForm() {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-t-4 border-[#0079C1] w-full max-w-sm mx-auto">
           
            <h2 className="text-xl font-semibold text-[#0079C1] mb-6">Log In</h2>

            <form className="space-y-4">
               
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Company ID <span>*</span>
                    </label>
                    <input
                        type="text"
                        className="w-full bg-white dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 py-1 focus:outline-none focus:border-[#0079C1]"
                    />
                </div>

          
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Operator ID <span >*</span>
                    </label>
                    <input
                        type="text"
                        className="w-full bg-white dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 py-1 focus:outline-none focus:border-[#0079C1]"
                    />
                </div>

              
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Password <span>*</span>
                    </label>
                    <input
                        type="password"
                        className="w-full bg-white dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 py-1 focus:outline-none focus:border-[#0079C1]"
                    />
                    <a href="#" className="text-xs text-[#0079C1] hover:underline block mt-1">
                        Reset your password
                    </a>
                </div>

              
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Token Passcode (if required)
                    </label>
                    <input
                        type="text"
                        className="w-full bg-white dark:bg-gray-700 border-b border-gray-300 dark:border-gray-600 py-1 focus:outline-none focus:border-[#0079C1]"
                    />
                    <a href="#" className="text-xs text-[#0079C1] hover:underline block mt-1">
                        What is this?
                    </a>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-[#0079C1] hover:bg-blue-600 text-white font-bold py-1 px-3 rounded text-sm transition-colors duration-200"
                    >
                        LOG IN
                    </button>
                </div>
            </form>
        </div>
    );
}
