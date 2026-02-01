const max=prompt("Enter the max number:");
const random=Math.floor(Math.random()*max)+1;
let guess=prompt("Guess the number:");

while(true)
{
    if(guess=="quit")
    {
        console.log("User quit");
        break;
    }
    if(guess==random)
    {
        console.log("You are right !Congragulation! your random number was",random);
    }
    else if(guess<random)
    {
        guess = prompt("hint:your guess was too small,Please try again");
    }
    else
    {
        guess=prompt("hint:your guess was too large.Please try again");
    }
}