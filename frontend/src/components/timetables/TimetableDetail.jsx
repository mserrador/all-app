import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// services
import { apiTimetables } from "../../services/timetables/timetableService";


function TimetableDetail () {

    const { id } = useParams();
    const [ timetable, setTimetable ] = useState(null);

    useEffect(() => {
        async function loadTimetable() {
            const data = await apiTimetables(id, "GET");
            setTimetable(data);
            
        }
    
        loadTimetable();
    }, [])

    if (timetable === null) {
        return ( <h3>Cargando...</h3>)
    }

    console.log(timetable)

    
    

    return (
        <>
            <h3>Name of the timetable: {timetable.name}</h3>
            <hr />
            <h4>days:</h4>
            <ul>
                {timetable.days.map(day => (
                    <li key={day.id}>
                        name: {day.name} <hr /> hours: 
                            <ul>
                                {day.hours.map(hour => (
                                    <li key={hour.id}>
                                        <p>hour: {hour.hour}, text: {hour.text}</p>
                                    </li>
                                ))}
                            </ul> 
                    </li>
                ))}
            </ul>
        </>
    )
}

export default TimetableDetail;