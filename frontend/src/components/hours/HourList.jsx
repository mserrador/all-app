// Router
import { Link } from "react-router-dom";

function HourList ({hours}) {



    return (
        <>
            <h4>List of hours: </h4>
            <ul>
                {hours.map(hour => (
                    <li>
                        <p>Hour: {hour.hour}</p>
                        <Link to={`/hours/${hour.id}`} state={hour}>Detail</Link>
                        <hr />
                    </li>
                ))}
            </ul>

        </>
    )
}

export default HourList;