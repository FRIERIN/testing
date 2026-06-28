import "../styles/Timeline.css";

function Timeline({ meetings }) {

    const START = 9 * 60;
    const TOTAL = 12 * 60;

    function toMinutes(time) {
        const [hour, minute] = time.split(":").map(Number);
        return hour * 60 + minute;
    }

    // Current time (Dummy for now)
    const currentMinutes = 17 * 60 + 50;

    // Position of current time marker
    const currentPosition =
        ((currentMinutes - START) / TOTAL) * 100;

    return (

        <div className="timeline">

            {/* Legend */}

            <div className="legend">

                <div className="legend-item">
                    <span className="occupied"></span>
                    Occupied
                </div>

                <div className="legend-item">
                    <span className="free"></span>
                    Free
                </div>

            </div>

            {/* Timeline */}

            <div className="track">

                {/* Grey Hour Blocks */}

                {Array.from({ length: 12 }).map((_, index) => (

                    <div
                        key={index}
                        className="hour-block"
                    ></div>

                ))}

                {/* Meetings */}

                {meetings.map((meeting) => {

                    const left =
                        ((toMinutes(meeting.start) - START) / TOTAL) * 100;

                    const width =
                        ((toMinutes(meeting.end) - toMinutes(meeting.start)) /
                            TOTAL) *
                        100;

                    const status =
                        currentMinutes >= toMinutes(meeting.start) &&
                        currentMinutes < toMinutes(meeting.end)
                            ? "current"
                            : "future";

                    return (

                        <div
                            key={meeting.id}
                            className={`meeting-block ${status}`}
                            style={{
                                left: `${left}%`,
                                width: `${width}%`,
                            }}
                        ></div>

                    );

                })}

                {/* Current Time */}

                <div
                    className="current-time-line"
                    style={{
                        left: `${currentPosition}%`,
                    }}
                >
                    <div className="current-time-dot"></div>
                </div>

            </div>

            {/* Time Labels */}

            <div className="time-scale">

                {Array.from({ length: 13 }, (_, i) => (

                    <span key={i}>
                        {String(i + 9).padStart(2, "0")}:00
                    </span>

                ))}

            </div>

        </div>

    );
}

export default Timeline;