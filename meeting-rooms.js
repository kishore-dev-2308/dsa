function canAttendMeetings(intervals) {

    intervals.sort((a,b)=>a.start - b.start);

    for(let i=1;i<intervals.length;i++)
    {
        if(intervals[i].start < intervals[i-1].end)
        {
            return false
        }
    }

    return true;
}

const intervals = [
    { start: 0, end: 3 },
    { start: 3, end: 6 },
    { start: 5, end: 10 }
];

console.log(canAttendMeetings(intervals));
