import { Link } from "react-router-dom";

function TimetableList ({timetables}) {
    
    return (
        <>
            <ul>
                {timetables.map((timetable) => (
                    <li key={timetable.id}>
                        <Link to={`/timetables/${timetable.id}`} >{timetable.name}</Link>
                    </li>
                ))}
            </ul>

        </>
    )
}

export default TimetableList;