let btn=document.querySelector("button");
btn.addEventListener("click",function()
{
    this.style.backgroundColor="green";
})
let h2=document.querySelector("h2");
let inp=document.querySelector("input");
inp.addEventListener("input",function()
{
    h2.innerText=this.value.replace(/[^A-Za-z ]/g,"");
})