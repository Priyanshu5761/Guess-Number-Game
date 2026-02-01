
// Question 1
let arr=[8,18,15,29,33,32];
let num=23;

function getElement(arr,num)
{
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i]>num)
        {
            console.log(arr[i]);
        }
    }
};
getElement(arr,num);

// Question 2

let str="abcabcdefgggh";

function getUnique(str)
{ 
    let ans="";
    for(let i=0;i<str.length;i++)
    {
        let curChar=str[i];
        if(ans.indexOf(curChar) ==  -1)
        {
            ans+=curChar;
        }
    }
    return ans;
}
getUnique(str);

// Question 3

const country=["Australia","Germany","United States of America"];

function longestName(country)
{
    let ansIdx=0;
    for(let i=0;i<country.length;i++)
    {
        let ansLength=country[ansIdx].length;
        let currLength=country[i].length;
        if(currLength>ansLength)
        {
            ansIdx=i;
        }
    }
    return country[ansIdx];
}
longestName(country);

// Question 4

let name ="priyanshupathak";

function countVowels(name)
{
    let count=0;
    for(let i=0;i<name.length;i++)
    {
        if(name.charAt(i)=='a'||name.charAt(i)=='e'||name.charAt(i)=='i'||name.charAt(i)=='o'||name.charAt(i)=='u')
        {
            count++;
        }
        
    }
    return count;

}

// Question 5

let start=100;
let end=200;
function generateRandom(start,end)
{
    let diff=end-start;
    return Math.floor(Math.random()*diff)+start;
}


