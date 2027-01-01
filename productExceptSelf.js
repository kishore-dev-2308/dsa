function productExceptSelf(arr)
{
    let result =[];

    let prefix = 1;

    for(let i=0;i<arr.length;i++)
    {
        result[i] = prefix;
        prefix *= arr[i];
    }

    let suffix = 1;

    for(let j = arr.length -1; j>=0;j--)
    {
        result[j] *= suffix;
        suffix *= arr[j];
    }

    return result;
}
let nums = [1,2,4,6];
console.log(productExceptSelf(nums));