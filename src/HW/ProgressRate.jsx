export default function ProgressRate({ progressData: {total, completed, progress }}) {

    return (
        <div>
            <p>전체 미션 수: {total}개</p>
            <p>완료한 미션 수: {completed}개</p>
            <p>진행율: {progress}%</p>
        </div>
    );
}