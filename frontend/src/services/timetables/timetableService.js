export async function apiTimetables({id = null, method = "GET", timetable = null} = {}) {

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
        console.log(timetable)
        let response = await 
        fetch("http://127.0.0.1:8000/timetable/timetable/",
            {method: method, 
            headers: {"Content-Type": "application/json"}, 
            body:JSON.stringify(timetable)})

        const data = await response.json();

        console.log(response.status);
        console.log(data);


        if(!response.ok) {
            throw new Error("Error creating the timetable")
        }

        return data;

    }
 
}



