let url="https://catfact.ninja/fact";

let btn=document.querySelector("button");

btn.addEventListener("click", async()=>
{
    let fact=await getFacts();
    console.log(fact);
    let p=document.querySelector("#result");
    p.innerText=fact;
});


async function getFacts() {
    try {
         let res = await axios.get(url);
         return res.data.fact;
    }
    catch(err)
    {
        console.log("Error:",err);
    }
   
}
// fetch(url)
// .then((res)=>
// {
//    return res.json();
// })
//  .then((data1)=>
//     {
//         console.log("Data 1 :",data1.fact);
//         return fetch(url);
//     })
//     .then((res)=>{
//         return res.json();
//     })
//     .then((data2)=>
//     {
//         console.log("Data 2-",data2.fact);
//     })
// .catch((err)=>
// {
//     console.log("ERROR-",err);
// })