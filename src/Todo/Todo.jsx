import { useParams, useNavigate } from "react-router-dom"
import "./App.css";

export default function Todo({todo, onDelete}){
    const {id} = useParams();
    const navigate = useNavigate();

    const targetTodo = todo.find((it) => String(it.id)===id);

    function goHome() {
        navigate("/");
    };

    function handleDelete() {
        onDelete(targetTodo.id);
        navigate("/");
    };

    if (!targetTodo) {
        return(
            <div className="App">
                <h2>상세 Todo 페이지</h2>
                <div>할 일을 찾을 수 없습니다.</div>
                <button className="back_btn" onClick={goHome}>목록으로 돌아가기</button>
            </div>
        );
    }

    return(
        <div className="App">
            <h2>Todo 상세 페이지</h2>
            <div className="todo_info">
                <div><strong>번호:</strong> {targetTodo.id}</div>
                <div><strong>내용:</strong> {targetTodo.content}</div>
                <div><strong>상태:</strong> {targetTodo.isDone ? '완료' : '미완료'}</div>
                <div><strong>생성일:</strong> {new Date(targetTodo.createdDate).toLocaleDateString()}</div>
            </div>
            <div className="btn_group">
                <button className="back_btn" onClick={goHome}>목록으로 돌아가기</button>
                <button className="delete_btn" onClick={handleDelete}>삭제</button>
            </div>
        </div>
    )
};