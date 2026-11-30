// Hooks
import { useEffect, useState } from "react";

// Router
import { Link, useParams } from "react-router-dom";

// services
import { apiTimetables } from "../../services/timetables/timetableService";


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

    console.log(timetable)

    
    

    return (
        <>
            <h3>Name of the timetable: {timetable.name}</h3>
            <hr />
            <h1>HERE GOES THE TIMETABLE</h1>
            <h4>List of the days</h4>
            <ul>
                {timetable.days.map(day => (
                    <li key={day.id}>
                        {day.name}
                        <Link to={`/Days/${day.id}`}><button>Detail</button></Link>
                    </li>
                ))}
            </ul>
            <button>Create a day</button>
        </>
    )
}

export default TimetableDetail;