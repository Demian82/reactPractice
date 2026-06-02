import { Link } from "react-router-dom";

export default function TodoItem({id, isDone, content, createdDate, onUpdate, onDelete}){
    
    return(
        <div className="TodoItem">
            <input 
                type="checkbox"
                checked={isDone}
                className="checkbox_col"
                onChange={()=>onUpdate(id)}/>
                <Link to={`/todo/${id}`}>
                    <p>
                        {content}
                    </p>
                </Link>
            <div className="date_col">{new Date(createdDate).toLocaleDateString()}</div>
            <button className="btn_col" onClick={()=>onDelete(id)}>삭제</button>
        </div>
    );
}