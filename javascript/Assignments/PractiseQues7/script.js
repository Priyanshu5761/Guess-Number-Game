let input=document.createElement('input');
let btn=document.createElement('button');
btn.innerText="Click Me!";
document.querySelector('body').append(input);
document.querySelector('body').append(btn);
btn.setAttribute("id","btn");
input.setAttribute("placeholder","username");
let button=document.querySelector('#btn');
btn.style.backgroundColor="blue";
btn.style.color="white";

let h1=document.createElement('h1');
document.querySelector('body').prepend(h1);
h1.innerHTML="<u>DOM Practise</u>";
h1.style.color="purple";
let p=document.createElement('p');
document.querySelector('body').append(p);
p.innerHTML="Apna College <b>Delta</b> Practice.";
let btns=document.querySelectorAll("button");
for(btn of btns)
{
    btn.onclick=function()
    {
        alert("button was clicked");
    }
}