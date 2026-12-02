// Router
import { Link, useLocation } from "react-router-dom";

// Componets
import DayDetail from "../../components/days/DayDetail";
import HourList from "../../components/hours/HourList";

function Day() { 

    const location = useLocation()
    const day = location.state

    return (
        <>
            <DayDetail day={day}/>
            <HourList hours={day.hours} />
            <Link>Add an Hour</Link>    
        </>
    )
}

export default Day;