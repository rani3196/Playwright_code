/*if (condition) {

block of code


}*/

var a =51
if (a%2==0){

    console.log("a is even num" )
}
else {
    console.log("a is odd num")
}



var a = 4560
var b =40 
var c = 640
if (a==b) {

    console.log("first if block logic executed")



}

else if(b==c){
console.log("Second if block logic executed")
}


else
    {
    console.log("both if block logic wrong else will execute")

}

//check if number divisible by 5 and 10

if (15%5==0 && 15%3==0) {

     console.log("number divisible by 5 and 3")
}

else {

    console.log("number not divisible by 5 and 3")
}
let age =15
if (age>=18) {

    console.log("Applicable for voting");


}
else {
     console.log("Not Applicable for voting");
}

let round1 = "Pass"
let round2 = "Pass"
let round3 ="Fail"

if(round1 == "Fail") {

     console.log("Eligible for 2nd round");

     if(round2 == "Pass")

        {

             console.log("Eligible for 3rd round");
        }

        if (round3 == "Fail") {

console.log("Not Eligible for Job-role");

        }


     
}

else {
console.log("Best-luck for next time");

}


 //*****ternary operator */
let round ="Pass"
let result = round=="Fail" ? "1st con true" : "Not true"
console.log(result)

let num=21
let output = num%2==0 ? "1st con true" : "Not true"
console.log(output)




