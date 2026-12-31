class Solution{


    encode(arr){
        let result = "";

        for(let i =0;i<arr.length;i++)
        {
            let len = arr[i].length;

            result += `${len}#${arr[i]}`;
        }

        return result;
    }

    decode(str)
    {
        let result = [];

        let size = "";
        for(let i=0;i<str.length;i++)
        {
            if(str[i] !== "#")
            {
                size = `${size}${str[i]}`;
            }
            else{
                size = Number(size);
                let start = i+1;
                let end = start + size;
                result.push(str.slice(start,end));

                i = end -1;
                size = "";
            }
        }

        return result;
    }
}

let s = new Solution();
let strs = ["Hello","World"];
let encoded = s.encode(strs);
console.log(encoded);

console.log(s.decode(encoded));