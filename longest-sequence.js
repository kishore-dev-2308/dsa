function longestConsecutive(nums) {

    let result = 0;
    let values = new Set(nums);

    for(let i=0;i<nums.length;i++)
    {
        if(!values.has(nums[i] - 1))
        {
            let start = nums[i];
            let count = 1;

            while(values.has(start +1))
            {
                start ++;
                count ++;
            }

            result = Math.max(result,count);
        }
    }

    return result;

}

let nums = [2,20,4,10,3,4,5,1];

console.log(longestConsecutive(nums));