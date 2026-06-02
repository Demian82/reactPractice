import React from "react";
import Book from "./Book"

function Library() {
    return (
        <div>
            <p>
                <h1>Library</h1>
                <Book name="book 1" price={3000}></Book>
                <Book name="book 2" price={4000}></Book>
            </p>
        </div>
    );
}

export default Library;