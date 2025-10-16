import React from "react";
import securityImg from "../assets/security.svg";

export default function SecurityNotice() {
    return (
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
            <div className="flex items-start space-x-4">
                <span className="p-2 rounded-full bg-white flex items-center justify-center">
                    <img src={securityImg} alt="Security" className="w-8 h-8 object-contain" />
                </span>

                <div>
                    <h3 className="font-bold text-gray-800 dark:text-white mb-2 text-lg">
                        Important Security Information
                    </h3>
                    <p className="text-sm text-pnc-text-gray dark:text-gray-400 leading-relaxed">
                        PNC will never call or message asking for login credentials or codes. Never share
                        this information even if the message appears official.
                    </p>
                    <p className="text-sm text-pnc-text-gray dark:text-gray-400 mt-3">
                        Visit the <a className="text-pnc-blue text-blue underline" href="#">PINACLE Security</a> page for more info.
                    </p>
                </div>
            </div>
        </div>
    );
}
