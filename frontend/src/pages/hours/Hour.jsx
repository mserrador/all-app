// Router
import { Link, useLocation } from "react-router-dom";

// components
import HourDetail from "../../components/hours/HourDetail";

function Hour () {

    const location = useLocation()
    const hour = location.state

    return (
        <>  <h4>Detail of the hour: </h4>
            <HourDetail hour={hour}/>
            <Link>Edit</Link>
            <Link>Delete</Link>

        </>
    )
}

export default Hour;