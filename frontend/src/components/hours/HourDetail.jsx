function HourDetail ({hour}) {

    console.log(hour)

    return (
        <>
            <p>Hour: {hour.hour}</p>
            <p>Content: {hour.text}</p>
            <p>Parent Day: {hour.days[0].name}</p>
        </>
    )
}

export default HourDetail;