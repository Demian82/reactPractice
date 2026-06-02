import { useState, useRef, useEffect } from "react";

export default function MissionInput({handleAddMission}) {
    const [input, setInput] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    function handleAddClick() {
        if (input === "") return;

        handleAddMission(input);

        setInput("");
        inputRef.current.focus();
    }

    return (
        <div>
            <input
                type="text"
                value={input}
                placeholder='오늘의 미션 입력'
                onChange={(e) => setInput(e.target.value)}
                ref={inputRef}/>
            <button onClick={handleAddClick}>추가</button>
        </div>
    );
}