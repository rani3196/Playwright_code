/* Exception Handling in JavaScript 
It is a mechanism to handle runtime errors in a program. 
It allows developers to catch and manage exceptions, preventing the program from crashing and providing a way to gracefully handle errors.

In JavaScript, exception handling is primarily done using the `try...catch` statement. 
The `try` block contains the code that may throw an exception, while the `catch` block contains the code to handle the exception if it occurs.    */   

/*try {
    // Code that may throw an exception
    let result = riskyOperation(); // Assume this function may throw an error
    console.log("Result:", result);
} catch (error) {
    // Code to handle the exception
    console.error("An error occurred:", error);
}*/




function try_catch_Exception()
{
    try
    {
        let a = 10
        let c =a + b
        console.log (c)


    }
    catch(error)
    {

        console.log("error msg" , error.message)
        console.log("errorname" , error.name)

    }

}
try_catch_Exception()

//try-catch-finally
/* 
try {
    // Code that may throw an exception
    let result = riskyOperation(); // Assume this function may throw an error
    console.log("Result:", result);
} catch (error) {
    // Code to handle the exception
    console.error("An error occurred:", error);
     */

    function tryCatchFinally(a,b) 
    {

        try {
        var c = a+b
        console.log(c)
        var d = a/0
        console.log("Value of d" , d)
        throw new Error("Something went wrong")
        }

        catch(error) {

            console.log("error message" , error.message)
            console.log ("error name " , error.name )
        }

        finally 
        {
            var n =5
            var fact = 1 
            for(var i =n;i>0 ;i--)
            {
                fact = fact*i

            }
            console.log ("fact of given num is" ,  fact)
        }

    }

    tryCatchFinally(10,20)



    //******************************************************* */

    //through custom exception with error message

    function getArraySum(Array1){
    try 
    {
        var sum = 0

    for(var num of Array1 )
    {
        sum= sum + num
         if (sum>=20) 
         {
            throw new Error ("sum should less than 20")
         }
         else {

            continue
         }


}

    }



      catch(error) {

            console.log("error message" , error.message)
            console.log ("error name " , error.name )
        }

}




    

    getArraySum ([20,50,80,90])



    //******************************************************* */

    //Nested level exception : When we declare one exception block in another exception block then its called Nested exception

    function nestedExceptionhandling() 
    {

        try {
            var a = 20
            var b = 50
            var c = (a+b)
            console.log(c/Tina)

            try {

             console.log("We are in inner try block")

             var x =400
             var y = 500
              console.log(x==y)/ Neeta

            

            }

            catch(error)
        
    {
        console.log("inner Error Message" , error.message)
        console.log("inner Error Name",error.name)

    }



        }
        catch(error)
        
    {
        console.log("Outer Error Message" , error.message)
        console.log(" Outer Error Name",error.name)

    }
    }

    nestedExceptionhandling()
