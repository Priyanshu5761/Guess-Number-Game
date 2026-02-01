// forEach Function
let arr=[1,2,3,4,5,6];

arr.forEach((el)=>
{
    console.log(el);
});

// Map Function

let num=[2,3,4,5,6,7];

let double = num.map(function(el)
{
   return el*2;
});

// Filter Function

let number=[2,3,4,5,8,9,10,12];

let even=number.filter((num)=>(num%2==0));

// Reduce method

let max=[1,2,3,4,5,16,7].reduce((max,el)=>{
    if(max<el)
    {
        return el;
    }else{
        return max;
    }
});
console.log(max);