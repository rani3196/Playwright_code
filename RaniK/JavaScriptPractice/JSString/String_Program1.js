//remove duplicate character from string

var str = "kakade"
var output = ""
for (var char of str) {
    if (output.includes(char)) {
        continue

    }
    else {
        output = output + char
    }

    console.log("************************************************")
}
console.log(output)

// write a program to count vowels in given string

var str1 = "We are learning javascript"
var count = 0

for (var vowels of str1) {
    if ("aeiou".includes(vowels)) {
        count++
    }
}
console.log(count)

console.log("************************************************")
//Get the first and last two characters

var str2 = "Javascript"

console.log(str2.slice(0, 2) + str2.slice(-2))

// find the character with highest frequency
var str3 = "programming"
var count = 0
for (var output of str3) {


}

var str = "programming"
var output = " "

for (var str2 of str) {
    if (output.includes(str2)) {

        continue


    }

    else {

        output = output + str2

    }
}
console.log(output)

// find the character with highest frequency
var str = "javvascript"
var count = {}

for (var ch of str) {
    count[ch] = (count[ch] || 0) + 1
}
var MFChar = 0
for (var ch in count) {

    if (count[ch] > MFChar) {
        MFChar = count[ch]
        var result =ch
    }
 
}
   console.log(MFChar)
    console.log(result)






