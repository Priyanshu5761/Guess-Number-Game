// check if all numbers in our array are multiple of 10 or not

let num=[10,20,30,40,50,60];

let mulTen=num.every((el)=>el%10==0);
console.log(mulTen);

// Create a function to find the min number in an array

function getMin(num)
{
    let min=num.reduce((min,el)=>
    {
        if(min<el)
        {
            return min;
        }else{
            return el;
        }
    });
    return min;
    
};

let arr=[2,5,8,20,12,43,1,63];
console.log(getMin(arr));


function getMinimum(...num)
{
    return num.reduce((min,el)=>min<el?min:el);
}

console.log(getMinimum(...num));