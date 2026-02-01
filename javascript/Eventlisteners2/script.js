let p=document.querySelector('p');
function print()
{
    console.log("item was clicked");
};
p.addEventListener("click",print);

let div=document.querySelector("div");
div.addEventListener("mouseenter",function()
{
    this.style.backgroundColor="pink";
});