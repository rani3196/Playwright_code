// Array Fundamentals
/*
1.Array can contains any type of data.
2.Array is mutable in nature so we can change its value at any time
3.Array follow indexing
 */
var arr1 = [10, "Rani" , "Anvi", [4,5,6], {3 : "Vini" , 4 : "Vidi"}]
console.log (arr1[4] ["3"])// key we need to write in single /double quotes

// get each value of array using loop
var arr2 = ["Anaya", "Ram" , "Ravi" , "Meena"]

for(var str of arr2) 
{
    console.log (str)
}
 //apply loog and getr indexing
 var arr3 = [3,4,5,6,7,10,8,9]

 for(var i in arr3)
    {
       //console.log((i) +  ": " + arr3[i]) 

    }

    //Array Methods

    // 1. push Method : This methos will help you to push data at the end of the array

    arr3.push(1)
    console.log("arr3_new : "  + arr3)

    //2.unshift Methos : This method will help you to add data at the start of the array
    arr3.unshift(500)
     console.log("arr3_new : "  + arr3)
//3.pop : This method will remove the value from end of the array and return it

arr3.pop(1)
console.log("arr3_new : "  + arr3)

//4.shift method :This method will help you to delete data at the start of the array
arr3.shift(500)
console.log("arr3_new : "  + arr3)
//splice method
/* splice mthod: require 3 Parameters : 1.index value 2. delete count 3.New value to add
splice(index; d count ;show output )
 */

var arr  = ["learn" ,"Typescrit" , "and" , "javascript"]
arr.splice(2,2,3,"POM" ,"JS", "TS")
console.log(arr)


let arr = [1, 2, 3, 4, 5];

arr.splice(1,2,15)//1,15,4,5

console.log(arr);



let Str = " rewewr : trew : wtrewtr"
console.log(Str.split(":" , 3))


let arr = [1, 2, 3, 4, 5,5656, "Tina"];

arr.splice(2,5,"Vidya")//1,2,Vidya
console.log(arr);

 //For-each loop : iterate through each value of array

var arr = [2,4,5] // by using normal function 
arr.forEach(function(num) 
{

   console.log (num)
}) 


var arr = [2,4,5] // by using normal function 
arr.forEach(function(index,value) 
{

   console.log (index,value)
}) 


var arr = [200, 450, 500,230,2,1,-5] // by arrow normal function 
arr.forEach((value,index,arr)=> 
   {
      //console.log (value,index,arr)
   })

   //Slice Method : This method will return new array from the existing array
   //var arr = [1,2,3,4,5]
   // console.log(arr.slice(1,4)) // 2,3,4

   // var arr2 =["Rani" , 4 , 8 , 10 , "Neeta" , "Geeta"  ]
   // console.log(arr2.slice(2,6)) //8 ,10 , Neeta ,Geeta

   //Include : It will return true or false if value is available
   //console.log (arr2.includes("Rani"))

   //sort Method

   //var output = arr.sort((a,b)=> a-b)
   //console.log(output)
   //reverse method
   //console.log(arr2.reverse())

   //join method will join array values
   
   var arr2 =["Rani" , 4 , 8 , 10 , "Neeta" , "Geeta"  ]
   var result = arr2.join("+")
   console.log(result) 
   /* 1. join() returns a string. 
      2. It does not modify the original array.
      3. + is the separator in this example. You can also use -, *, or spaces.*/
