function ClockJapan(props) {
  return (
    <div>
      <h1>
        Japan Time:{" "}
        {new Intl.DateTimeFormat("ja-JP", {
            timeStyle: "long",
            timeZone: "Asia/Tokyo",
            }).format(new Date())}</h1>
    </div>
  );
}

export default ClockJapan;