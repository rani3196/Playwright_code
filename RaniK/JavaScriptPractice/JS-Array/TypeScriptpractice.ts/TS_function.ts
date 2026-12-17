function addition (a: number , b: number)
{
    var  c  = a+b 
    console.log(c)
}

addition(45,45)

//function with return type
function factorial (num :number) :  number
{
    var fact = 1
    for(var i = num ; i>0;i--)
    {
        var fact = fact * i
    
       
    }
     console.log(fact)

     return num
        
}

factorial(5)

//arrow function with typescript

var evennum = (a : number)=> 
    {
        if(a%2==0) {

            console.log(" num is even" , a)
        }

        else 
        {
             console.log(" num is odd" , a)
        }

        
    }

    evennum (19)
