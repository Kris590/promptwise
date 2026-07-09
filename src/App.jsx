import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-950 dark:text-white transition-all duration-300">
        <Navbar />

        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/pricing" element={<Hero />} />
          <Route path="/dashboard" element={<Hero />} />
          <Route path="/about" element={<Hero />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;