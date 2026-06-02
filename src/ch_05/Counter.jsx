import React, {useState} from "react";
import Even from "./Even";
import './CounterCss.css'

function Counter() {
    const [count, setCount] = useState(1);
    
    function plus(){
        setCount(count+1);
        console.log(count);
    }

    function minus(){
        setCount(count-1);
        console.log(count);
    }

    function multiply(){
        setCount(count*2);
        console.log(count);
    }

    function divied(){
        setCount(count/2);
        console.log(count);
    }

    
    return(
        <div className="CounterCss">
            <p>현재 값: {count}</p>
            <Even number={count}></Even>
            <button onClick={plus}>+1</button><br />
            <button onClick={minus}>-1</button><br />
            <button onClick={multiply}>*2</button><br />
            <button onClick={divied}>/2</button>
        </div>
    )
}

export default Counter;