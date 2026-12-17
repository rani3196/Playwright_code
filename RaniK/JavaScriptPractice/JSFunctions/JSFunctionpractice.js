/* 1.Function is a block of code that we can use it for different parameters
 2.function is help us to reduce redundancy
 3.we can call function from one module to another
 4.Also we can improve the code reuseability

 Syntax:
 function functionName(parameter)
 {
 code block
 }

 2.
 functionName(parameter)//parameterized
{ 
code 
}

3.functionName()//Non-parameterized
{ 
code 
}
 
 
 */

function substraction(num1,num2)
{
console.log(num1-num2)


}

substraction(100,50)

var x = 900
//var y = 800

for(y=0;y<=5;y++)
    {



substraction(x,y)

}




/*1.there are two ways to provide values to the function parameter directly


1.pass by value : while calling the function we can provide values to the function parameter directly
2.if we declare duplicate function name,then it will consider only latest defined method.

3.pass by reference : while calling the function we can get different variable name and there referance to provide the values

4.If we declare duplicate function name then it will consider only latest defined function.

*/
console.log("***************")
function GetEvenValues(arr)

{
  for (var val of arr)
    {

        if(val%2==0) {

            console.log(val)
        }

    }

}

GetEvenValues([2,8,15,16,19,24,21])

var arr2 = [8,6,2,12,16,18]
for(var val2 of arr2)
{

    console.log(val2)

}

//Function with default parameters

function multiplication (v1,v2=4)
{
    console.log(`mul of v1 and v2 : ${v1*v2}`)
}
multiplication(5)

function GetUserDetails(user) 
{
console.log(user)

for(var key_values of Object.entries (user))
{
   console.log(key_values) 
}
}
GetUserDetails({name : "Rani" , phone_no : "7848481520 ," , Age : 30})


function factocode(num)

{
    fact =1
  
    for (var i = num;i >0 ;i--) 
        {
            fact = fact * i
        }

        return(fact)
    }

        var output  = factocode(4)
         console.log(output) 

         //Arrow Function : its a anonymous function that we can define anyhwere without providing its name.

         var Greeting = (name) => 
            {

     console.log("Hello " + name) 

         }

         
         Greeting ("Rani")

         console.log ("*************************")

         var mul = (x,y)=>
         {
    return x*y
         }

  mul (5,6) 
  var output= mul (5,6) 
  console.log(output)
 
console.log("############################")
 
//21 to 30

var totalsum = (num) => 
    {
        var sum =0 
        for(i=21;i<=num;i++)
        {
            sum = sum + i
        }

        return sum



    }

    var output = totalsum(30)
    console.log(output)

    console.log("************************")
    /* Callback function : when we provide function as a parameter to another function then it is called as a Callback function */

function greeting (name)
{
 console.log ("Hello" + name)
}

function processuser (callback) 
{
 let name = "Rani" 
 callback (name)
     
}
processuser (greeting) 

//provide arrow-function as a parameter
//by using custom function 

function calculate(a,b,callback)
{
    let result =a*b
    callback(result)
}

function display (value)
{
console.log("mul of 10 and 5 is" + value)
}

calculate(10,5 ,display )




console.log("by using arrow function ") 

function display(value )
    {
console.log("mul of 4 and 5 is" + value)
    }



     var calculate =(a,b ,callback) =>
         {
 let result1 = a*b
callback(result1)

         }

        


    calculate (4,5 ,display)



     console.log("************************")



    function Repeatstring(n,callback) 
    {
       for (var i = 0;i <= n;i++)
         {
           
callback()

         }
         

    }
   
    function display ()
    {
       console.log("print msg 5 times" )
      
       

    }

    Repeatstring(5, display)

  Repeatstring (7,() => {
    
            console.log("JS is easy" )
  }
)

var str =(status)=>
    {
return status.split("")



    }

  
   var output =  str ("Available")
   var output =  str ("Available")
   console.log(output)


var prime = (num)=>
    {
if (num%2==0) 
    {
      console.log("not Prime")
      return num
  
    }
    else 
    {
       console.log("Prime") 
    }

    }

    prime (6)

    console.log("****************")

    var string = (unique)=>
    {
    
if (unique== "453Rani") 
    {
      console.log(unique , "Duplicate" )
      return unique
  
    }
    else 
    {
       console.log("same") 
    }

    }

    string ("43353Rani")

    

  

    

        





  





       


