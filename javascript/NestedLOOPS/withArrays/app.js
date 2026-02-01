let heroes=[["spiderman","batman","ironman","thor"],["flash","batman","antman","wolverine"]]
for(let i=0;i<heroes.length;i++)
{
    console.log(i,heroes[i],heroes[i].length);
    for(let j=0;j<heroes[i].length;j++)
    {
      console.log(j,heroes[i][j]);

    }
}