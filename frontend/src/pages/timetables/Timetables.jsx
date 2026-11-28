// Hooks
import { useEffect, useState } from "react";

// services
import { apiTimetables } from "../../services/timetables/timetableService";

// components
import TimetableList from "../../components/timetables/TimetableList";

// Router
import { Link } from "react-router-dom";

function Timetables() {
    const [timetables, setTimetables] = useState([]);

    useEffect(() => {
        async function loadTimetables() {
            const data = await apiTimetables(null, "GET");
            setTimetables(data);
        }

        loadTimetables();
    }, [])

    return (
        <>
            <h3>Time tables</h3>
            <TimetableList timetables={timetables} />
            <Link to="/tiemtables/create"><button>Create a Timetable</button></Link>
        </>
    )
}

export default Timetables;