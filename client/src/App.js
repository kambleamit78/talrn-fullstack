import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage.jsx";
import HirePage from "./components/TalrnSignup.jsx";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hire" element={<HirePage />} />
      </Routes>
    </Router>
  );
};

export default App;
