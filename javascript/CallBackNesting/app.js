h1=document.querySelector("h1");

function changeColor(color,delay)
{
    return new Promise((resolve,reject)=>
    {
         setTimeout(()=>
    {
        h1.style.color=color;
        resolve("Color was changed");
    },delay)
    });
}
    changeColor("red",1000)
    .then(()=>
    {
        console.log("Red color was changed");
        return changeColor("Orange",1000);
    })
    .then(()=>
    {
        console.log("Orange color was chnaged");
        return changeColor("Grey",1000);
    })
    .then(()=>
    {
        console.log("Yellow color was changed");
        return changeColor("Blue",1000);
    })
    .then (()=>
    {
        console.log("Blue color was changed");
    })

// function saveToDB(data,success,failure)
// {
//    let internetSpeed=Math.floor(Math.random()*10)+1;
//    if(internetSpeed>4)
//    {
//     success();
//    }else{
//    failure();
//    }
// }
// saveToDB("Priyanshu Pathak",()=>
// {
//     console.log("Success:data was successfully saved");
//     saveToDB("Khushi Jaiswal",()=>
//     {
//          console.log("Success 2:data was successfully saved");
//          saveToDB("I Love You",()=>
//          {
//            console.log("Success 3:data was successfully saved");
//          },()=>
//          {
//            console.log("Failure 3:Data connection is weak"); 
//          });
//     },()=>
//     {
//          console.log("Failure 2:Data connection is weak");
//     })
// },()=>
// {
//      console.log("Failure:data connection is weak");
// })

// <--------Promises-------->
// function saveToDB(data)
// {
//     return new Promise((resolve,reject) =>
//     {
//         let internetSpeed=Math.floor(Math.random()*10)+1;
//         if(internetSpeed>4)
//         {
//             resolve("Resolve:Data is successfully saved");
//         }else{
//             reject("Reject:Weak connection");
//         }
//     });

// <--------Promise Chaining-------->
   
// }
// saveToDB("Priyanshu Pathak")
// .then((result)=>
// {
//     console.log("data 1 is saved") ;
//     console.log("Result of promise",result);
//     return saveToDB("Khushi Jaiswal");
// })
// .then((result)=>
// {
//     console("Data 2 is saved");
//     console.log("Result of promise",result);
//     return saveToDB("I love you");
// })
// .then((result)=>
// {
//     console.log("Data 3 is saved");
//     console.log("Result of promise",result);
// })
// .catch((error)=>
// {
//     console.log("Promise was rejected");
//     console.log("Error of promise",error);
// })