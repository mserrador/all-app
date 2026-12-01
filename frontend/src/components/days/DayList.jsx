// Router
import { Link } from "react-router-dom"


function DayList(days) {

    return (
        <>
            <h4>List of the days</h4>
            <ul>
                {days.days.map(day => (
                    <li key={day.id}>
                        {day.name}
                        <Link to={`/days/${day.id}`} state={day}>Detail</Link>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default DayList;