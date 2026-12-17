//Apply loop on object key using key
var obj1 = { a: 50, b: 60, c: 80, d: 80 }

/*for(var k_val in obj1)
{
    //console.log(obj1[k_val])

}*/

for (var E_V in obj1) {
    console.log(E_V)
    //console.log(obj1[E_V])

}
//Object.assign() => method=  Create a method to combine multiple object and create new object

var obj1 = { a: 25, b: 50 }
var obj2 = { c: 80, d: 90 }
var obj3 = { e: 100, f: 120 }
var obj4 = { g: 98,  h: 150 }

var output = Object.assign ({} ,obj1,obj2,obj3,obj4)
console.log(output)

//Freeze Method : this method does not allow to modify object values
var obj5 = {name : "Avni", age : "21", email : "abc@gmail.com"}
Object.freeze(obj5)
//obj5.city = "Pune" , "Mumbai"
//console.log(obj5)

obj5.name = "Vidya"
console.log(obj5)

// Seal method :When we dont want to delete and add anything new in object but want to modify or update existing property then we use seal method

var EmpDetails = {name : "Adira", age : "25", email : "abyc@gmail.com"}

Object.seal(EmpDetails)

 //EmpDetails.Companyname = "Infosys"

//console.log(EmpDetails)

//delete EmpDetails.age
//console.log(EmpDetails)

EmpDetails.name = "Mana"
console.log(EmpDetails)

//hasOwn Method : This method will return true if certain key is available in object
console.log(Object.hasOwn(EmpDetails , 'age'))
console.log(Object.hasOwn(EmpDetails , 'Company'))

//fromEntries() method is used to create object from array in the form of key-value pair
var Arr1 = [['a' , 40, ],['b',400],['c', 850]]

console.log(Object.fromEntries(Arr1))








//write a program where we store value as key and its square as a value on object
var arr = [5,6,8,10]
var output = {}

for(var val of arr)
{
    output [val]= val**2
}
console.log (output)

//write a program to find max value from object

var obj2 = {'a' : 45,'b' : 45576,'c' : 4556,'d' : 45556}
var max = 0

for (var val in obj2)// of data provide specific value and in data provide you index position . we can use of operator with array or string and in operator when we want to itearate key-value in object
{
console.log(val , obj2[val])

{
    if(obj2[val]>max)
   
    max = obj2[val]
}
}

console.log("max value in given object is : " , max)

//write a program to calculate total bill as per fruits purchase by customers
var Fruit_inventory = {Apple : 100, banana : 250 ,Mango : 800}
var fruitnamewithprice = { Apple: 50, banana: 20, Mango: 90 }
var fruitpurchased = { Apple: 10, banana: 25, Mango: 60 }
var total = 0
var remaining_FruitQty = {}

for (var fruit in fruitnamewithprice) {
    //console.log(fruit , fruitnamewithprice[fruit])

    var fruitname = fruit
    var Fr_price = fruitnamewithprice[fruit]
    var quantity = fruitpurchased[fruit]
    var Fruitbilltotal = Fr_price * quantity
    

    var total = total + Fruitbilltotal
    console.log(fruitname, Fr_price, quantity, Fruitbilltotal)
    remaining_FruitQty[fruit] = Fruit_inventory[fruit] - quantity

}

console.log(total)
 
console.log(Fruit_inventory ,remaining_FruitQty)


//write a program to calculate total electricity bill
//if total unit <=100 : per unit charge is 25Rs
//if Tu >=100 and Tu<=300 per unit charge is 50rs
//if Tu>300 :Pu charge is 100rs
var Customerbill_Details = {Raj : 300, Rina : 580, Vina : 50}




for(var customer in Customerbill_Details)
{
    var unit = Customerbill_Details[customer]
    var bill= 0
if(unit<=100 ) 
    {
        
      bill= unit * 25
       
    }

     else if((unit>=100) && (unit<=300)) 
        {
             bill = unit * 50
           
        }

        else if (unit>300)
        {
           bill =  unit * 100
          
        }

    console.log (customer + " : "+ bill )    
}





