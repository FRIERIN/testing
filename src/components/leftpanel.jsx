import "../styles/LeftPanel.css";

function LeftPanel({ room, attendance, roomStatus, currentMeeting }) {

    const radius = 80;
    const circumference = 2 * Math.PI * radius;

    const strokeDashoffset =
        circumference - (attendance / 100) * circumference;

    const attendees = currentMeeting?.footfall || 0;

    return (

        <div className="left-panel">

            {/* Status */}

            <div className="status">

                <span className="status-dot"></span>

                <span>{roomStatus}</span>

            </div>

            {/* Room Details */}

            <div className="room-details">

                <h2>{room.name}</h2>

                <p>
                    Floor {room.floor} • {room.seats} Seats
                </p>

            </div>

            {/* Attendance */}

            <div className="attendance">

                <div className="attendance-circle">

                    <svg width="190" height="190">

                        <circle
                            className="circle-bg"
                            cx="95"
                            cy="95"
                            r={radius}
                        />

                        <circle
                            className="circle-progress"
                            cx="95"
                            cy="95"
                            r={radius}
                            style={{
                                strokeDasharray: circumference,
                                strokeDashoffset: strokeDashoffset
                            }}
                        />

                    </svg>

                    <div className="circle-text">

                        <h1>{attendees}</h1>

                        <p>of {room.seats}</p>

                    </div>

                </div>

                <span className="attendance-label">

                    ATTENDEES

                </span>

            </div>

        </div>

    );

}

export default LeftPanel;