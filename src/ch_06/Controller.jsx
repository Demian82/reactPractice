import React from 'react';

export default function Controller({handleSetCount}) {
    return(
        <div>
            <button onClick={()=>handleSetCount(-1)}>-1</button>
            <button onClick={()=>handleSetCount(-10)}>-10</button>
            <button onClick={()=>handleSetCount(-100)}>-100</button>
            <button onClick={()=>handleSetCount(+100)}>+100</button>
            <button onClick={()=>handleSetCount(+10)}>+10</button>
            <button onClick={()=>handleSetCount(+1)}>+1</button>
            <button onClick={()=>handleSetCount(0)}>초기화</button>
        </div>
    );
}