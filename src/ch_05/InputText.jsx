import React, {useState} from "react";

function InputText() {
    const [text, setText] = useState("")
    
    // 숫자만 입력받기
    function handleOnChange(e){
        // inNaN(value)
        // value가 NaN이면 true, 아니면 false
        if(!isNaN(e.target.value)) {
           setText(e.target.value);
        }
    };

    function reset() {
        setText("");
    };

    return(
        <div>
            <input value={text} onChange={handleOnChange} />
            <button onClick={reset}>초기화</button>
            <p>{text}</p>
        </div>
    );
}

export default InputText;