import { useState, useRef } from "react";

export default function TodoEditor({onCreate}){
    const [content, setContent] = useState("");
    const inputRef = useRef(null);

    function onSubmit() {
        if (content === "") {
            inputRef.current.focus();
            return;
        }

        onCreate(content);

        setContent("");
    };

    const activeEnter = (e) => {
        if(e.key === "Enter") {
            onSubmit();
        }
    }

    return(
        <div className="TodoEditor">
            <h3>새로운 Todo 작성하기</h3>
            <div className="editor_wrapper">
                <input 
                    type="text"
                    placeholder="새로운 Todo..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={(e) => activeEnter(e)}
                    ref={inputRef} />
                <button onClick={onSubmit}>추가</button>
            </div>
        </div>
    );
}