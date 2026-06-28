const room = {
    id: 1,
    name: "Conference Room A",
    floor: 3,
    seats: 8,
    meetings: [
        {
            id: 1,
            title: "Q3 Planning",
            organizer: "John Smith",
            start: "15:00",
            end: "16:30",
            footfall: 5
        },
        {
            id: 2,
            title: "Design Review",
            organizer: "Sarah Lee",
            start: "17:35",
            end: "19:35",
            footfall: 4
        },
        {
            id: 3,
            title: "Weekly Sync",
            organizer: "Alex",
            start: "20:15",
            end: "21:00",
            footfall: 3
        }
    ]
};

export default room;