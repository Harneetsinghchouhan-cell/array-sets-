 const input=require("readline-sync")
 var s=[[12,34,6,34,22],[4,66,34,6,24]]
console.log(s)
console.log("Elements are:")
for(i=0;i<5;i++)
{
    for(j=0;j<5;j++)
    {
        process.stdout.write(""+s[i][j])
    }
    console.log()
}