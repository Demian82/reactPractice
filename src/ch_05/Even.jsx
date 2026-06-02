import React, {useState} from "react";

function Even(props) {

    return(
        <div>
            {props.number % 2 ==0
            ? <p>짝수</p>
            : <p>홀수</p>}
            {new Date().toLocalesTimeString}
        </div>
    );
}

export default Even;