import React from "react";
import { useState, useRef } from "react";
import './style.css'

export default function SearchUseref() {

    const [text, setText] = useState("");
    const refInput = useRef(null);
    
    function handleOnChange(e){
        setText(e.target.value);
    }

    function handleOnClick(){
        console.log(refInput);
        if (text.length < 6){
            console.log(refInput.current.focus());
        }
        else{
            setText("");
        }
        
    }

    return(
        <div>
            <div>
                <div className="container">
                    <div className="item1 item">1</div>
                    <div className="item2 item">2</div>
                    <div className="item3 item">3</div>
                    <div className="item4 item">4</div>
                    <div className="item5 item">5</div>
                </div>
            </div>
            <input value={text} ref={refInput} onChange={handleOnChange}/>
            <button onClick={handleOnClick}>작성완료</button>
        </div>
    );
}