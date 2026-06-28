import "../styles/RightPanel.css";

function RightPanel({ currentMeeting, nextMeeting }) {

    return (

        <div className="right-panel">

            {/* Current Meeting */}

            <div className="section">

                <span className="section-title">

                    CURRENT MEETING

                </span>

                <div className="meeting-card">

                    <h2>

                        {currentMeeting?.title || "No Current Meeting"}

                    </h2>

                    <div className="meeting-info">

                        <span>

                            {currentMeeting
                                ? `${currentMeeting.start} - ${currentMeeting.end}`
                                : "--:--"}

                        </span>

                        <span>

                            {currentMeeting?.organizer || "--"}

                        </span>

                    </div>

                </div>

            </div>

            {/* Next Meeting */}

            <div className="section">

                <span className="section-title">

                    UP NEXT

                </span>

                <div className="next-card">

                    <div>

                        <h3>

                            {nextMeeting?.title || "No Upcoming Meeting"}

                        </h3>

                        <p>

                            {nextMeeting
                                ? `${nextMeeting.start} - ${nextMeeting.end}`
                                : "--:--"}

                            {" • "}

                            {nextMeeting?.organizer || "--"}

                        </p>

                    </div>

                    <span className="arrow">

                        →

                    </span>

                </div>

            </div>

        </div>

    );

}

export default RightPanel;