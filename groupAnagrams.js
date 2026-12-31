function groupAnagrams(strs)
{

    let grouped = new Map();

    for(let i = 0; i< strs.length;i++)
    {
        let sorted = strs[i].split("").sort().join("");

        grouped.set(sorted,(grouped.has(sorted) ? [...grouped.get(sorted),strs[i]] : [strs[i]]));
    }

    return [...grouped].map(c => c[1]);
}

let strs = ["act","pots","tops","cat","stop","hat"];

console.log(groupAnagrams(strs));