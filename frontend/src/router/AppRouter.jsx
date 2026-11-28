import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home"
import Timetables from "../pages/timetables/Timetables";
import TimetableDetail from "../components/timetables/TimetableDetail";

// Components
import Navbar from "../components/Navbar";


function AppRouter() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/timetables" element={<Timetables />} />
                <Route path="/timetables/:id" element={<TimetableDetail />} />
                <Route path="/tiemtables/create" element={<TimetableDetail/>} />
            </Routes>
        </>

    )
}

export default AppRouter;