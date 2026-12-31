
function checkValidAnagram(a,b)
{

    if(a.length !== b.length)
    {
        return false;
    }
    const aCount = {};
    const bCount = {};

    for(let i =0; i<a.length;i++)
    {
        aCount[a[i]] = (aCount[a[i]] || 0) +1;
        bCount[b[i]] = (bCount[b[i]] || 0) +1;
    }

    for(let key in aCount)
    {
        if(aCount[key] !== bCount[key])
        {
            return false;
        }
    }

    return true

}

let s = "racecar", t = "carrace";

console.log(checkValidAnagram(s,t));
