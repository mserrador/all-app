// Hooks
import { useState } from "react";

// Components
import TimetableForm from "../../components/timetables/Forms/TimetableForm";

function CreateTimetable () {

    const [name, setName] = useState("")

    return (
        <>
            <h3>Create a Tiemtable</h3>
            <TimetableForm setName={setName} />
            <p>{name}</p>
        </>
    )
}

export default CreateTimetable;