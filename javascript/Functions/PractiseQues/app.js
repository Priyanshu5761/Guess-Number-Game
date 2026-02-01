let str = [" Priyanshu ", " love ", " Khushi ", " and ", " also ", " Khushi ", " love ", "Priyanshu!"];
function concat(arr)
{
  let result = "";
  for (let i = 0; i < arr.length; i++)
  {
    result += arr[i];
  }
  return result;
}
console.log(concat(str));
