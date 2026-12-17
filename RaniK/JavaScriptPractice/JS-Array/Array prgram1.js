//write a prigram to find out max value from an array
var value_arr = [30, 10, 45, 78, 19]
var max = 0


for (var value of value_arr) {
    if (value > max) {
        max = value

    }

    else {

        continue
    }
}

console.log(max)

//write a code to shift all value which are +ve to left and -ve to right

var arr = [10, 12, 13, 14, 15, -3, -4, -5, -6]
var num = []
for (var val of arr) {
    if (val < 0) {
        num.unshift(val)
    }

    else {
   ,     num.push(val)
    },

}

console.log(num)

//Find Second max value
var arr1 = [40, 50, 60, 800, 789, 566, 456, 556]
var max = 0
var smax = 0
for (var val of arr1) {


    if (val > max) {
        max = val
    }
    else if (val < max && val > smax) {
        smax = val
    }
}
console.log(max)
console.log(smax)

// write program to find prime numbers from array
//write a program to get combination of two values is 10
// write a program to print square of even values and cube of odd values
// write a program to re move duplicate values

var num = [2,4,9,11,13,17,23,29]



for (var i = 0  ; i<num.length ; i++) 
{
    var count =0
for(var j = 2; j <num [i];  j++) 
{
    if(num [i] % j == 0)
    {
        count ++ ;

        break;
    }

}
    if (count == 0)
        {
            console.log (prime + ": " + num[i])

        }

}

