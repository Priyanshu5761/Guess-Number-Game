let div=document.querySelector("div");
let ul=document.querySelector("ul");
let lis=document.querySelectorAll("li");
div.addEventListener("click",function()
{
    console.log("item is cliicked");
})
ul.addEventListener("click",function(event)
{
    event.stopPropagation();
    console.log("item is cliicked");
})
for (li of lis) {
    li.addEventListener("click",function(event)
{
     event.stopPropagation();
    console.log("item is cliicked");
})
}
