import React from "react";

function Book(props) {
    return (
        <div>
            <p>
                <h1>This book's name: {props.name}</h1>
                <h3>this book's price: {props.price}</h3>
            </p>
        </div>
    );
}

export default Book;