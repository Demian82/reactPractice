import './App.css'
import { useEffect, useRef, useState } from "react";
import Header from './Header';
import ProgressRate from './ProgressRate';
import MissionInput from './MissionInput';
import MissionList from './MissionList';

export default function App() {
    const [missions, setMissions] = useState([]);

    const totalMissions = missions.length;
    const completedMissions = missions.filter(mission => mission.done).length;

    const progressData = {
        total: totalMissions,
        completed: completedMissions,
        progress: totalMissions === 
        0 ? 0 : Math.round((completedMissions / totalMissions) * 100),
        remain: totalMissions - completedMissions
    };

    function handleAddMission(missionText) {
        const newMission = {
            id: Date.now(),
            text: missionText,
            done: false
        };

        setMissions([...missions, newMission]);
    }

    function handleToggle(targetId) {
        const updateMissions = missions.map((mission) => 
            mission.id === targetId 
            ? { ...mission, done: !mission.done } : mission
        );
        setMissions(updateMissions);
    }
    
    function handleDelete() {
        const deleteMissions = missions.filter((mission) =>
            !mission.done);
        setMissions(deleteMissions);
    }

    useEffect(()=> {
        if (totalMissions === 0) {
            document.title = '오늘 미션 완료!';
        } else {
            document.title = '남은 미션' + progressData.remain +'개'
        }
    }, [missions, totalMissions, progressData.remain])

    return (
        <div>
            <Header />
            <ProgressRate missions={missions} progressData={progressData}/>
                <MissionInput handleAddMission={handleAddMission}/>
            <div>
                <MissionList
                    missions={missions}
                    handleToggle={handleToggle}
                />
            </div>
            <div>
                <button onClick={handleDelete}>완료한 미션 삭제</button>
            </div>
        </div>
    );
}