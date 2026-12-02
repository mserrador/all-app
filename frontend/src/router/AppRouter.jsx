import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home"
import Timetables from "../pages/timetables/Timetables";
import TimetableDetail from "../components/timetables/TimetableDetail";
import CreateTimetable from "../pages/timetables/CreateTimetable";
import Day from "../pages/days/Day";
import Hour from "../pages/hours/Hour";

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
                <Route path="/tiemtables/create" element={<CreateTimetable/>} />
                <Route path="/days/:id" element={<Day/>} />
                <Route path="/hours/:id" element={<Hour/>} />
            </Routes>
        </>

    )
}

export default AppRouter;