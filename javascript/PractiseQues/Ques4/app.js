const favMovie="IronMan";
let guess=prompt("Guess your favourite movie name ?");
while((favMovie!=guess)&&(favMovie!="Quit"))
{
    guess=prompt("Please select your favourite movie name correctly!");
}
if(favMovie==guess)
{
    console.log("Congragulations!");

}else{
    console.log("You Quit!");
}