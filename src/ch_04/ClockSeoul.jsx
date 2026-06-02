function ClockSeoul(props) {
  return (
    <div>
      <h1>
        Seoul Time:{" "}
        {new Intl.DateTimeFormat("ko-KR", {
            timeStyle: "long",
            timeZone: "Asia/Seoul",
            }).format(new Date())}</h1>
    </div>
  );
}

export default ClockSeoul;