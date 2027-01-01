function isPalindrome(s)
{
    let l =0;
    let r = s.length -1;

    while(l<r)
    {
        while(l<r && !checkAlphaNum(s[l]))
        {
            l++
        }
        while( r > l && !checkAlphaNum(s[r]))
        {
            r--;
        }
        if(s[l].toLowerCase() !== s[r].toLowerCase())
        {
            return false;
        }

        l++;
        r--;
    }

    return true;
}

function checkAlphaNum(a)
{
    return(
        (a >= 'A' && a <= 'Z') ||
        (a >= 'a' && a <= 'z') || 
        (a >= '0' && a <= '9')
    )
}

let s = "Was it a car or a cat I saw?"

console.log(isPalindrome(s));