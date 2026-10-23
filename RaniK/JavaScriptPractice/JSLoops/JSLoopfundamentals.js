//Javascript Loop
/*when we want to execute certain condition n number of times then we can go for for loop in script*/

//const PromptSync = require("prompt-sync")

for (var i = 0; i <= 10; i++) {


    console.log(i)
}

for (var i = 10; i >= 0; i--) {


    console.log(i)
}

//table of given value
var num = 25
for (var i = 1; i <= 10; i++) {


    console.log(i, "*", "num", ":", i * num)
}

console.log("Get factorial of given values")

/*const prompt = require ('prompt-sync')();
const numEn = prompt ('Enter your number')
fact =1 
for(var i =Number(numEn); i>0;i--)

    {

        fact =fact * i
    }

    console.log("Factorial of your number : " , fact )*/

//Apply loop on string datatype

var str1 = "Rani Kakade"
for (var val of str1) {
    console.log(val)
}

var arr1 = [80, 82, 84]
for (var num of arr1) {
    console.log(num)

}

//Write a program to check given number is prime number
//The number can divide by one and with same number

var num = 100
var prime = true

for (i = 2; i < num; i++) {

    if (num % i == 0) {
        prime = false

    }



}
if (prime) {

    console.log("Prime number", num)
}
else {
    console.log("Not-Prime number", num)
}

console.log("**************************")
//Nested for loop : For one single value of  outer loop entire inner loop will execute

//ourt loop
/*  for(condition) {
    for (condition)
      
      {


      }
  }
      */


for (i = 1; i <= 5; i++) {

    console.log("i value : " + i)




    console.log("**************")
    for (j = 1; j <= 2; j++) {
        console.log("j value : " + j)

    }
    console.log("**************")


}

// Get list of all prime numbers from 0 to 100


for (var num = 2; num <= 100; num++) {
    var prime = true

    for (var i = 2; i < num; i++) {
        if (num % i == 0)

            prime = false
        break

    }

    if (prime) {
        console.log(num, "its a prime number")
    }

    else {
        "its not prime number"
    }

}

/* When the number of occurences is not fixed then we go for while loop and if fixed then we go for : for loop
Syntax:
while(condition) {
code block
}
 

var  L =0

while(true){

    L++;
    console.log(L)
} */
//A do...while loop always executes its body at least once, even if the condition is initially false.
var m = 25
do {
    m = m + 1
    console.log(m)


}
while (m <= 27)


var username = "Admin"
var password = "Admi5n124"
var Activestatus = true
var user1 = "Admin"
var password1 = "Admin124"
var num = 4
do {
    if (username == user1 && password == password1) {
        Activestatus = true
        console.log("Login successful")
    }

    else {
        Activestatus = false
        console.log("Login Failed")
        Activestatus = false
    }


    if (Activestatus) {

        for (var i = 1; i <= 10; i++) {

            console.log("Table of 4 ", " : ", num * i)
            Activestatus = false

        }

    }

}

while (Activestatus)



/*const prompt = require('prompt-sync')()

var age = prompt("Enter your age")

if(age>=18){

console.log("Eligible to buy movie tickets")


}
else {

   console.log("Not eligible to buy movie tickets")
}*/

const prompt = require('prompt-sync')()
var username = prompt("Enter your username")
var password = prompt("Enter you password")

if (username == "Rani" && password == "Rani123") {

    console.log("Congrartulations you successfully logged in")
}
else {

    console.log("logged out please login again")
}


























