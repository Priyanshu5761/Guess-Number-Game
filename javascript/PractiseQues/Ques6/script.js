// Question 1
let arr=[1,2,3,4,5];

const square=arr.map((el)=>el*el);
console.log(square);

const sum=square.reduce((acc,curr)=>acc+curr,0);
console.log(sum);

const avg=sum/arr.length;
console.log(avg);

// Question 2

let num=[1,2,3,4,5];
const newArr=num.map((el)=>el+5);
console.log(newArr);

// Question 3 

let str=["priyanshu","himanshu","sudhnashu","divyanshu"];

console.log(str.map((el)=>el.toUpperCase()));

// Question 4

const doubleAndReturnArgs = (arr, ...args) => [arr, ...args.map((el) => el * 2)];

console.log(doubleAndReturnArgs([1,2,3,4,5],6,7,8));

// Question 5

const mergeObjects=(obj1,obj2)=>({...obj1,...obj2});
console.log(mergeObjects({a:1,b:3,c:4},{d:9,e:7,f:8}));