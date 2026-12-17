//Object data types
/*
1.Object data store in key value pair format
2.object does not allowes to store duplicate keys but allowes to store duplicate values//unique key ,duplicate values
3.Object does not follow indexing
4.object is mutable in nature so we change any value any time
5.object can have one null key 
6.if we insert duplicate key it will use only latest spcified value with that key as key should unique

*/


//console.log (object)
var obj = {
Name : 'Rani', age : '30' , V1 : 4.5 , hobbies : {cricket : 'fav game', food : 'Pani-puri'} ,maritial_status : true,age : '1'
}
console.log(Object.keys(obj.hobbies)[0])
console.log(obj.hobbies[1])


//get value from object using key

//console.log(object.maritial_status) // by using .
//console.log(object['maritial_status']) // by using square bracket 

//add new key value pair in object


var obj1 = {a : 50 , b : 60 , c : 98 }

obj1.d = 95
obj1.f = 850
// console.log (obj1)

//update existing key with new value

obj1.d = 59 
//console.log (obj1)

// delete one key

//console.log (obj1)
//console.log (obj1['2']) 

//if only keys

console.log(Object.keys(obj1))

// if only values

console.log(Object.values(obj1))

//Key-value

console.log(Object.entries(obj1))













