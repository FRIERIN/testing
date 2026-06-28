export function toMinutes(time){

    const [h,m]=time.split(":").map(Number);

    return h*60+m;

}

export function geCM(){

    const now=new Date(

        new Date().toLocaleString(

            "en-US",

            {

                timeZone:"Asia/Hong_Kong"

            }

        )

    );

    return now.getHours()*60+now.getMinutes();

}
export function getCurrentMinutes() {
    return toMinutes("18:20");
}
export function getCurrentMeeting(meetings){

    const now=getCurrentMinutes();

    return meetings.find(meeting=>{

        return now>=toMinutes(meeting.start)

            &&

            now<toMinutes(meeting.end);

    });

}
export function getNextMeeting(meetings){

    const now=getCurrentMinutes();

    return meetings.find(meeting=>{

        return toMinutes(meeting.start)>now;

    });

}
export function getRoomStatus(meetings){

    return getCurrentMeeting(meetings)

        ?

        "IN USE"

        :

        "AVAILABLE";

}
export function getAttendance(room){

    const meeting=getCurrentMeeting(room.meetings);

    if(!meeting){

        return 0;

    }

    return (meeting.footfall/room.seats)*100;

}
export function getCurrentTime() {

    const now = new Date(

        new Date().toLocaleString(

            "en-US",

            {

                timeZone: "Asia/Hong_Kong"

            }

        )

    );

    const hours = String(now.getHours()).padStart(2, "0");

    const minutes = String(now.getMinutes()).padStart(2, "0");

    const seconds = String(now.getSeconds()).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;

}
export function getCurrentDate() {

    const now = new Date(

        new Date().toLocaleString(

            "en-US",

            {

                timeZone: "Asia/Hong_Kong"

            }

        )

    );

    const options = {

        weekday: "short",

        day: "numeric",

        month: "short",

        year: "numeric"

    };

    return now.toLocaleDateString("en-GB", options);

}