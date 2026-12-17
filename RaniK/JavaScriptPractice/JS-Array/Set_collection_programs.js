/*
Set is a built-in JavaScript object used to store a collection of unique values.

A Set does not allow duplicate values.

Set maintains the insertion order of elements.

We can store any type of values in a Set, such as numbers, strings, objects, and arrays.

We can create a Set using the new Set() constructor.

We can add elements using the add() method.

We can remove elements using the delete() method.

We can check whether an element exists using the has() method.

We can find the total number of elements using the size property.

We can remove all elements using the clear() method.

We can iterate through Set elements using for...of, forEach(), or other iteration methods.

Set is commonly used to remove duplicate values from an array.
*/
const setvalues = new Set(['Ram' , 'Rina','Hina' ,'Mina' , 'Ram'])
console.log(setvalues)

setvalues.add ("Mrunal")
setvalues.delete("Ram")
console.log(setvalues)

//Check given data available or not
console.log(setvalues.has("Mina"))
//clear all data from set
//setvalues.clear()
//console.log(setvalues)
console.log(setvalues.size)
console.log(setvalues)

//Apply loop on set data
for(var val of setvalues)
{
console.log(val)
}

//************************************** */
/*Map
1.Map is a transformer : map()
2. Map help us to transform the array values in same patterm
3.How it works : its loop through your array and pass each item into call-back function and after that build a brand new array using returned values
*/
var arr = [5,6,7,8,9,10]
var output = arr.map(num=>num*10)
console.log(output)

//Filter Method
//filter value from array by using Filter method

var output = arr.filter(arr=>arr%2==0)
console.log(output)

//reduce method : this method return the combine result from array

var Sum = arr.reduce((c,d)=>(c+d))
console.log(Sum)





