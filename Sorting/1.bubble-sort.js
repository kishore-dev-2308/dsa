function bubbleSort(arr){

    for(let i=0; i< arr.length;i++)
    {

        let swapped = false;
        for(let j =0; j< arr.length -1 - i; j++)
        {
            if(arr[j] > arr[j+1])
            {
                [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
                swapped = true;
            }
        }

        if(!swapped)
        {
            break;
        }
    }

    return arr;
}

let arr = [3, 5, 2, 7,1,1,1];

console.log(bubbleSort(arr));