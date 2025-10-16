import React from "react";
import Home from "./pages/Home";
// import bgImage from "./assets/bg.jpg"; // ✅ Import image
import bgImage from "./assets/bg.svg";

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col font-sans"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Home />
    </div>
  );
}
