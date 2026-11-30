// Router
import { Link } from "react-router-dom";

function Day(day) { 

    return (
        <>
            <h3>Day: {day.name}</h3>
            <p>List of hours: </p>    
        </>
    )
}

export default Day;