function twoSum(nums,t)
{
    let checked = new Map();

    for(let i =0;i<nums.length;i++)
    {
        let balance = target - nums[i];

        if(checked.has(balance))
        {
            return [checked.get(balance),i];
        }

        checked.set(nums[i],i);
    }
}



let nums = [3,4,5,6], target = 8;

console.log(twoSum(nums,target));