import React, { useState, useRef } from 'react';
import Header from "./Header";
import TodoEditor from "./TodoEditor";
import TodoList from "./TodoList";
import "./App.css"


export default function Home({todo, onCreate, onDelete, onUpdate, onClearAll, onDeleteDone}){

    return(
        <div className="App">
            <Header/>
            <TodoEditor onCreate={onCreate}/>
            <TodoList 
                todo={todo} 
                onUpdate={onUpdate} 
                onDelete={onDelete}
                onClearAll={onClearAll}
                onDeleteDone={onDeleteDone}
            />
            
        </div>
    );
}