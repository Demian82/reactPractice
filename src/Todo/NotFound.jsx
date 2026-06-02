import { Link, useNavigate } from "react-router-dom"

export default function NotFoundPage() {
    return (
        <div>
            <h1>404 존재하지 않는 페이지 입니다</h1>
            <Link to="/">돌아가기</Link>
        </div>
    )
}