import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Todo/Home";
import Todo from "./Todo/Todo";
import NotFound from "./Todo/NotFound";
import axios from "axios";

const API_URL = "http://localhost:3003/todos";

export default function App() {
    useEffect(() => {
        const getTodos = async() => {
            const res = await axios.get(API_URL);
            setTodo(res.data);
        };

        getTodos();
    }, []);

    const [todo, setTodo] = useState([]);
    // const idRef = useRef(0);
    
    const onCreate = async (content) => {
        const newItem = {
            isDone: false,
            content: content,
            createdDate: Date.now()
        };

        const res = await axios.post(API_URL, newItem);
        setTodo([res.data, ...todo]);
    }

    const onUpdate = async (targetId) => {
        const targetTodoList = todo.find((todo)=>
            todo.id === targetId)
        const res = await axios.patch(`${API_URL}/${targetId}`, {
            isDone: !targetTodoList.isDone,
        });
        setTodo(
            todo.map((item) =>
                item.id === targetId ? res.data : item
            )
        );
    }

    const onDelete = async (targetId) => {
        await axios.delete(`${API_URL}/${targetId}`);
        setTodo(todo.filter((item) => item.id !== targetId));
    }

    function onClearAll() {
        const newTodoList = [];
        setTodo(newTodoList)
        localStorage.setItem('todo', JSON.stringify(newTodoList));
    }

    function onDeleteDone() {
        const newTodoList = todo.filter((item)=> !item.isDone)
        setTodo(newTodoList)
        localStorage.setItem('todo', JSON.stringify(newTodoList));
    }

    return(
        <div>
            <Routes>
                <Route 
                    path='/'
                    element={
                        <Home
                            todo={todo}
                            onCreate={onCreate}
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                            onClearAll={onClearAll}
                            onDeleteDone={onDeleteDone}
                        />
                    }/>
                <Route
                    path='/todo/:id'
                    element={
                        <Todo
                            todo={todo}
                            onDelete={onDelete}
                        />
                    }/>
                <Route path="*" element={<NotFound/>} />
            </Routes>
        </div>
    );
};
