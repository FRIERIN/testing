import Header from "./components/header";
import Tabs from "./components/tabs";
import LeftPanel from "./components/leftpanel";
import RightPanel from "./components/rightpanel";
import Timeline from "./components/timeline";

import "./styles/App.css";

import room from "./data/bookingService";

import {
    getCurrentMeeting,
    getNextMeeting,
    getAttendance,
    getRoomStatus
} from "./utils/roomUtils";

function App() {

    // Business Logic
    const currentMeeting = getCurrentMeeting(room.meetings);

    const nextMeeting = getNextMeeting(room.meetings);

    const attendance = getAttendance(room);

    const roomStatus = getRoomStatus(room.meetings);

    return (

        <div className="app">

            <Header room={room} />

            <Tabs />

            <div className="content">

                <LeftPanel
                    room={room}
                    attendance={attendance}
                    roomStatus={roomStatus}
                    currentMeeting={currentMeeting}
                />

                <RightPanel
                    currentMeeting={currentMeeting}
                    nextMeeting={nextMeeting}
                />

            </div>

            <Timeline meetings={room.meetings} />

        </div>

    );

}

export default App;