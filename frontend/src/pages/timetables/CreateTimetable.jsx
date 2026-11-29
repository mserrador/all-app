// Router
import { useNavigate } from "react-router";

// Components
import TimetableForm from "../../components/timetables/Forms/TimetableForm";

// Api service Timetable
import { apiTimetables } from "../../services/timetables/timetableService";

function CreateTimetable () {

    const navigate = useNavigate()

    async function createTimetable(timetable) {
        await apiTimetables({
            method: "POST",
            timetable
        })

        navigate("/timetables")
        
    }

    return (
        <>
            <h3>Create a Tiemtable</h3>
            <TimetableForm onSubmit={createTimetable} />
        </>
    )
}

export default CreateTimetable;