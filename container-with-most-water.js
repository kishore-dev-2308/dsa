function solution(heights){

    let l = 0;
    let r = heights.length -1;

    let max = 0;

    while(l<r)
    {
        let area = (r - l) * Math.min(heights[l],heights[r]);

        max = Math.max(max,area);

        if(heights[l] <= heights[r])
        {
            l++;
        }
        else{
            r--
        }
    }

    return max;

}

let heights = [1,7,2,5,4,7,3,6,8];

console.log(solution(heights));