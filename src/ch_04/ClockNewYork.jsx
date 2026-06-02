function ClockNewYork(props) {
  return (
    <div>
      <h1>
        New York Time:{" "}
        {new Intl.DateTimeFormat("en-US", {
            timeStyle: "long",
            timeZone: "America/New_York",
            }).format(new Date())}</h1>
    </div>
  );
}

export default ClockNewYork;