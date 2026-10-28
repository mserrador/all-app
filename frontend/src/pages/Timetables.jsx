import { useEffect, useState } from "react";

// services
import { getTimetables } from "../services/timetables/timetableService";

// components
import TimetableList from "../components/timetables/TimetableList";

function Timetables() {
    const [timetables, setTimetables] = useState([]);

    useEffect(() => {
        async function loadTimetables() {
            const data = await getTimetables(null);
            setTimetables(data);
        }

        loadTimetables();
    }, [])

    return (
        <>
            <h3>Time tables</h3>
            <TimetableList timetables={timetables} />
        </>
    )
}

export default Timetables;