let todo=[];
let req=prompt("Please enter you request ");

while(true)
{
    if(req=="quit")
    {
        console.log("Quitting app");
        break;
    }

    if(req=="list")
    {
        console.log("-------------");
        for(let i=0;i<req.length;i++)
        {
            console.log(i,todo[i]);
        }
        console.log("-------------");
    }
    
    else if(req=="add")
    {
      let task=prompt("Please enter the task you wan to add ");
      todo.push(task);
      console.log("Task added");
    }
    else if(req=="delete")
    {
        let idx=prompt("Please enter the index you want to remove");
        todo.splice(idx,1);
        console.log("Task deleted");
    }
    else
    {
        console.log("Wrong input");
    }
    req=prompt("Please enter you request ");
}