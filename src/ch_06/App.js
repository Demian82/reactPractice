import Viewer from './Viewer'
import Controller from './Controller';
import './App.css'
import { useState, useEffect } from 'react';
import Even from './Even';

export default function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    function handleSetCount(value) {
        
        if (value == 0){
            setCount(0);
        }
        else {
            setCount(count+value);
        }
    };

    function handleSetText(e) {
        
        setText(e.target.value)
    }

    // useEffect(()=>{
    //     console.log("Count Update");
    //     return ()=> {
    //         console.log("return");
    //     }
    // }, [count]);
    

    return (
        <div className="App">
            <h1>Counter App</h1>
            <div>
                <input value={text} onChange={handleSetText} />
                <p>{text}</p>
            </div>
            <div>
                <Viewer count={count}/>
                {count % 2 === 0 && <Even/>}
            </div>
            <div>
                <Controller handleSetCount={handleSetCount} />
            </div>
        </div>
    );
}