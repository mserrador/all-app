// Hooks
import { useEffect, useState } from "react";

// Router
import { Link, useParams } from "react-router-dom";

// services
import { apiTimetables } from "../../services/timetables/timetableService";

// Components
import DayList from "../days/DayList";


function TimetableDetail () {

    const { id } = useParams();
    const [ timetable, setTimetable ] = useState(null);

    useEffect(() => {
        async function loadTimetable() {
            const data = await apiTimetables({id:id});
            setTimetable(data);
            
        }
    
        loadTimetable();
    }, [])

    if (timetable === null) {
        return ( <h3>Loading...</h3>)
    }

    return (
        <>
            <h3>Name of the timetable: {timetable.name}</h3>
            <hr />
            <h1>HERE GOES THE TIMETABLE</h1>
            <DayList days={timetable.days}/>
            <button>Add a day</button>
        </>
    )
}

export default TimetableDetail;