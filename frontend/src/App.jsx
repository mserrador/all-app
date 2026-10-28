import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

// components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Timetables from "./pages/Timetables";
import TimetableDetail from "./components/timetables/TimetableDetail";

function App() {

  return (
    <>
      <h1>ALL-APP</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/timetables" element={<Timetables />} />
        <Route path="/timetables/:id" element={<TimetableDetail />} />
      </Routes>
    </>
  );
}

export default App;