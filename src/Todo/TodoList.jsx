import React, { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList({todo, onUpdate, onDelete, onClearAll, onDeleteDone}){
    const [search, setSearch] = useState("");
    
    function onChangeSearch(e) {
        setSearch(e.target.value);
    };

    function getSearchResult() {
        return search === ''
        ? todo
        : todo.filter((item)=>item.content.includes(search));
    };

    return(
        <div>
            <button onClick={onDeleteDone}>완료된 목록 삭제</button>
            <button onClick={onClearAll}>전체 삭제</button>
            <input 
                value={search}
                className="search"
                onChange={onChangeSearch}
                placeholder="검색어를 입력하세요"/>
            <div>
                {getSearchResult().map((item)=>(
                    <TodoItem 
                        key={item.id} {...item}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
}