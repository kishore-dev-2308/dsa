function containsDuplicate(nums)
{
    let numbers = new Set();

    for(let i = 0 ;i< nums.length;i++)
    {
        if(numbers.has(nums[i]))
        {
            return true;
        }

        numbers.add(nums[i]);
    }

    return false;
    
}

let nums = [1, 2, 3];
console.log(containsDuplicate(nums));