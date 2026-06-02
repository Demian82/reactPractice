import {useState} from "react";

function InputReset() {
    const [text, setText] = useState("");

    function reset() {
        setText("");
    };

    return(
        <button onClick={reset}>초기화</button>
    );
}

export default InputReset;