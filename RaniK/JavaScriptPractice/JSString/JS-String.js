var p_name  ="Rani"
var email ="ranik@gmail.com"
var age = "30"

console.log("name is :", p_name[3])

console.log ("My name is " + p_name + ": " + "email id is " + ":"+ email + ": " + "age is"+ age)// concat with + operator
var result =    `My name is  ${p_name} age is  ${age} and email is ${email}`  // concat with backtick
console.log(result)  
/* String methods 
To Uppercase
To Lower case*/
console.log (p_name.toUpperCase(), p_name.toLowerCase())
console.log("*************************************")
//includes method : this method returen true if any character or substring is available in target string
var str1 = "Rani"
console.log(str1.includes('i'))

//replace string : it will replace one word or one character by another word/ character in given string
console.log(str1.replace('Rani', 'Deevya'))
console.log(str1)

//string is immutable in nature so we can not modify ,update the original string
//string follows indexing

// trim method :it will remove all the trailing spaces in given string means the space present before the string or after the string not middle one
var str2 = " T ig er"
//console.log(str2.trim())
console.log(str2.replace(/\s/g ,""))
 // split method : this method split the string in words with the help of delimeters
 var str3 = "India  is , my ,country"
 console.log(str3.split("."))
 //index  method : this method will returns the index position of string or any given character
 var str4 = "I love my pet animal"
 console.log(str4.indexOf("a"))
 //slice method : this method return small string from long string
 //slice(start index,last index)
 console.log(str4.slice(5))
 //concat : This method combine values and generate new string

 var str3 = "Rani"
 var str4 ="Kakade"
 console.log(str3.concat ( " ",str4))

 /*ASCII VALUE 
 A-Z = 65-90
 a-z = 97-122
 */

 var result = "B".charCodeAt(0) // it will return ASCII value
 console.log(result)

 var r1 = str4.charAt(3) // it will return char at that indexing position
 console.log(r1)

 
 var result = // it will return Char 
 console.log(String.fromCharCode(90))
 //all char from A-Z
 var result  = " "
 for(var i=65;i<=90;i++)
    {
        result =result+ String.fromCharCode(i)
    }

    console.log(result)

  

    



