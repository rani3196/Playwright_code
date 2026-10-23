/*primitive datatypes
:The data type that holds only one value at a time which is immutable in nature
1.number
2.String
3.boolean
4.null
5.undefined

******Non-primitive datatype******
1.Array
2.object
3.Function



*/

//1.number 
var n1 = 20
var n2 = 20
var n3 = 3.50
var n4 =8.54646546546
var n5 = -478

console.log (n1,n2,n3,n4,n5 , " : "   , typeof   n1, typeof   n2, typeof   n3, typeof   n4, typeof   n5    )
 
// 2. In string datatype it will follow indexing

var r = "RANIKAKADE"
console.log(r[3]);
console.log(r[7]);

// 3. boolean : it gives only otwo values true or false
//.when we us condition we use this data type

console.log(n1==n2);

//4.undefined : when we decalare variable and didnt assign value then data type is undefined 
var t 
console.log(t , typeof t)// datatype and value both are undefined

//5.null : intentionally keep blank value
var p1 = null;
console.log(p1, typeof p1); // datatype is object and value is null

//Non-primitive data type contains multiple values and  mutable in nature means we can update them

//1. Array : Array can store all type of values in square bracket and follow the indexing like string

var arr1 = ["10",0.5,78944556.555,'js',[2,3,4],{a : 5 , b: 9}, true,false] 
console.log(arr1[3]);
console.log(arr1[5] ['a']);
console.log (arr1[0].replace(10, 5))

//object : this non=primitive data type store the values in key-vale pair
//1.duplicate keys are not allowed key should be unique
//2.value can be duplicate, there is no restriction on value

var Animal = {A1 : "Tiger" , A2 : "Panda", A3 : "Elephant"}
console.log(Animal)
// Add new property to object datatype


Animal.A4 = "cat"

console.log(Animal)
// remove new property to object datatype
delete Animal.A2
console.log( "output after delete property" , Animal)

//you can retrive any value from object datatype using key name

console.log(Animal['A3']);

//3.function
//it is a block of code which avoid duplicacy of code and we can re-use number of times
function addition(a1,a2){
    
    console.log("Addition of a1,a2 : " , a1+a2);
}
//call function
addition(40,"Rani")




