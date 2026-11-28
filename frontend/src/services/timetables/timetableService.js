export async function apiTimetables(id, method) {

    if (id === null && method === "GET") {
        let response = await fetch("http://127.0.0.1:8000/timetable/timetable/")

        if (!response.ok) {
            throw new Error("Error obtaining timetables")
        }

        return response.json();

    } else if (id && method === "GET") {
        let response = await fetch(`http://127.0.0.1:8000/timetable/timetable/${id}/`)

        if (!response.ok) {
            throw new Error("Error obtaining the timetable")
        }

        return response.json()

    } else if (id === null && method === "POST") {
        let response = await fetch("http://127.0.0.1:8000/timetable/timetable/",{method: method})

        if(!response.ok) {
            throw new Error("Error creating the timetable")
        }
    }
 
}



