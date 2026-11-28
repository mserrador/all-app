// Router
import { Link } from "react-router-dom"

function TimetableForm ({setName}) {

    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const name = formData.get("timetable_name")

        setName(name)
        console.log(name)
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label name="timetable_name_label">Name of the Timetable: </label>
                <input type="text" id="timetable_name" name="timetable_name" required/>
                <Link to="/timetables"><button type="submit">Send</button></Link>
            </form>
        </>
    )
}

export default TimetableForm;