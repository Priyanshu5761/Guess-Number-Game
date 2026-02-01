//  Assignment 4

// Question 1

let arr=[1,2,3,5,6,2,3];
let num=2;

for(let i=0;i<arr.length;i++)
{
    if(arr[i]==num)
    {
        arr.splice(i,1);
    }
   
}
 console.log(arr);

//  Question 2

let num2=287152;
let counter=0;
while(num2>0)
{
    num2=Math.floor(num2/10);
    counter++;
}
console.log(counter);

//  Question 3

let num1=287152;
let sum =0;
while(num1>0)
{
  let remainder=num1%10;
  sum+=remainder;
  num1= Math.floor(num1/10);
}

console.log(sum);

// Question 4
let number =prompt("Enter the number you want factorial of:");
let factorial=1;
for(let i=1;i<=number;i++)
{
    factorial=factorial*i;
}
console.log(`factorial of ${number} is ${factorial}`);


// Question 5

let array=[5,7,8,3,9,11];
let largest=0;
for(let i=0;i<array.length;i++)
{
    if(largest<array[i])
    {
        largest=array[i];
    }
}
console.log(largest);