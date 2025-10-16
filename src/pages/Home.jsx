import React, { useState } from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import InfoCards from "../components/InfoCards";
import SecurityNotice from "../components/SecurityNotice";
import LoginForm from "../components/LoginForm";
import Footer from "../components/Footer";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalImages = 3;

    return (
        <>
            <Header />
            <main className="flex-grow py-8">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {/* Hero Section */}
                        <HeroSection currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />


                        <div className="flex  space-x-3 mt-2">
                            {Array.from({ length: totalImages }).map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-3.5 h-3.5 rounded-full border border-[#0079C1] transition-all duration-300 ${currentIndex === index ? "bg-white" : "bg-transparent"
                                        }`}
                                ></button>
                            ))}
                        </div>


                        <InfoCards />
                        <SecurityNotice />
                    </div>

                    <LoginForm />
                </div>
            </main>
            <Footer />
        </>
    );
}
