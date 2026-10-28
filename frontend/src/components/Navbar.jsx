import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h4>Functions</h4>
            <ul className = "navbar-links">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/timetables">Timetables</Link>
                </li>

            </ul>
        </nav>
    )
}

export default Navbar;