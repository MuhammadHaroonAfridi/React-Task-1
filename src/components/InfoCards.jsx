import React from "react";
import img1 from "../assets/info1.png"; 
import img2 from "../assets/info2.png"; 

export default function InfoCards() {
    const cards = [
        {
            title: "BUILD EXPERIENCES WITH OUR APIs",
            desc: (
                <>
                    Visit our <a className="text-pnc-blue underline" href="#">API Developer Portal</a>
                </>
            ),
            img: img1,
        },
        {
            title: "INTEGRATE YOUR PNC ACCOUNTS WITHIN YOUR ERP",
            desc: (
                <>
                    Get started using <a className="text-pnc-blue underline" href="#">PINACLE Connect</a>
                </>
            ),
            img: img2,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cards.map((card, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow flex items-center space-x-4">
                    <img src={card.img} alt={card.title} className="h-16 w-16 object-contain" />
                    <div>
                        <h3 className="font-bold text-gray-800 dark:text-white">{card.title}</h3>
                        <p className="text-sm text-pnc-text-gray dark:text-gray-400">{card.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
