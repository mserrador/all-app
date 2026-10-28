export async function getTimetables(id) {

    if (id === null) {
        let response = await fetch("http://127.0.0.1:8000/timetable/timetable/")

        if (!response.ok) {
            throw new Error("Error obtaining timetables")
        }

        return response.json();

    } else {
        let response = await fetch(`http://127.0.0.1:8000/timetable/timetable/${id}/`)

        if (!response.ok) {
            throw new Error("Error obtaining the timetable")
        }

        return response.json()
    }
 
}

