//  <----------Async Keyword used to nomral function to a async function---------->
//  async function greet()
// {
//     return "Priyanshu Pathak";
// }

// greet()
// .then((result)=>
// {
//     console.log("Promise was fulfilled");
//     console.log("Result was",result);
// }
// )
// .catch((err)=>
// {
//     console.log("Promise was rejected with err",err);
// })

h1=document.querySelector("h1");

function changeColor(color,delay)
{
    return new Promise((resolve,reject)=>
    {
       
         setTimeout(()=>
    {
        let num=Math.floor(Math.random()*5)+1;
        if(num>3)
        {
            reject("Promise was rejected!");
        }
        h1.style.color=color;
        console.log(`color was changed to ${color}`);
        resolve("Color was changed");
    },delay)
    });
}
// <----------Await Keyword---------->
async function demo()
{
  try
  {
   await changeColor("red",1000);
   await changeColor("indigo",1000);
   await changeColor("purple",1000);
   await changeColor("violet",1000);
   changeColor("beige",1000);
  }
  catch(err){
    console.log("Error was caught");
    console.log(err);
  }
  let a =5;
  console.log(a);
  console.log("new num:",a+3);
   
}