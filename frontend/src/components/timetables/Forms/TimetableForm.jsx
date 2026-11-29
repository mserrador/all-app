function TimetableForm ({onSubmit}) {


    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const name = formData.get("timetable_name")
        
        let timetable = {
            name:name
        }

        onSubmit(timetable)
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label name="timetable_name_label">Name of the Timetable: </label>
                <input type="text" id="timetable_name" name="timetable_name" required/>
                <button type="submit">Send</button>
            </form>
        </>
    )
}

export default TimetableForm;