function Clock(props) {
    const timezone = {
        "Seoul": "Asia/Seoul",
        "Japan": "Asia/Tokyo",
        "New York": "America/New_York",

    }
    return (
    <div>
        <h1>
            {props.location} Time:{" "}
        </h1>
        <h2>
            
            {new Intl.DateTimeFormat("ko-KR", {
            timeStyle: "long",
            timeZone: timezone[props.location],
            }).format(new Date())}
        </h2>
    </div>
  );
}

export default Clock;