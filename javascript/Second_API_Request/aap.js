let url2="https://dog.ceo/api/breeds/image/random";

let btn=document.querySelector("button");

btn.addEventListener("click", async()=>
{
    let link=await getImages();
    let img=document.querySelector("#result");
    img.setAttribute("src",link);
    console.log(link);
});


async function getImages() {
    try {
         let res = await axios.get(url2);
         return res.data.message;
    }
    catch(err)
    {
        console.log("Error:",err);
        return "/";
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