import React, {useState, useRef} from "react";

export default function CountUseref() {
    
    const [state, setState] = useState(0);
    let variable = 0;
    const ref = useRef(0);

    return(
        <div>
            <p>state: {state}</p>
            <button onClick={()=>{setState(state+1)}}>up!!</button>

            <p>variable: {variable}</p>
            <button onclick={()=>{variable++}}>var: up</button>

            <p>Ref: {ref.current}</p>
            <button onClick={()=>{ref.current++;
                console.log(ref.current);
            }}>ref up</button>
        </div>
    );
}