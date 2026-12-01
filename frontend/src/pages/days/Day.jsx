// Router
import { Link, useLocation } from "react-router-dom";

// Componets
import DayDetail from "../../components/days/DayDetail";

function Day() { 

    const location = useLocation()
    const day = location.state

    return (
        <>
            <DayDetail day={day}/>
            <p>List of hours: </p>
            <Link>Add an Hour</Link>    
        </>
    )
}

export default Day;