function selectionSort(arr)
{
    for(let i=0;i<arr.length;i++)
    {
        let minindex = i;

        for(let j = i+1;j<arr.length;j++)
        {
            if(arr[j] < arr[minindex])
            {
                minindex = j;
            }
        }

        if(minindex !== i)
        {
            [arr[i],arr[minindex]] = [arr[minindex],arr[i]];
        }
    }

    return arr;
}

let arr = [3, 5, 2, 7,1,1,1];

console.log(selectionSort(arr));