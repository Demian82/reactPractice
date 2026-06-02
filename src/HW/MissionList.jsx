
export default function MissionList({missions, handleToggle}) {
    return (
        <div>
            <h2>미션 목록</h2>
            <ul>
                {missions.map((mission) =>(
                        <li key={mission.id}>
                            <input 
                                type="checkbox"
                                checked={mission.done}
                                onChange={() => handleToggle(mission.id)}
                            />
                            <span style={{ textDecoration: mission.done ? 'line-through' : 'none' }}>
                                {mission.text}
                            </span>
                        </li>
                ))}
            </ul>
        </div>
    );
}
