//Date:21/01/2026
console.log("my name is \"Hemant\".")
console.log("my name is 'Hemant'")
//let x='adam d'angelo'
//escape sequence characters:
//if we try to print the x string then JS will misunderstand it and give us error
// we can use "/" inside a string with double quotes, as i use it in line 1.
// other escape sequence characters are as follows:
// '\n'-->newline
// '\t'-->tab, add 4 spaces
// '\r'-->carrige return
console.log("my name is \"Hemant\". \nAnd my sir name is Bansal.")
//my name is "Hemant". 
// And my sir name is Bansal.

console.log("my name is \"Hemant\".\tAnd my sir name is Bansal.")
//my name is "Hemant". 	And my sir name is Bansal.

console.log("my name is \"Hemant\".\rAnd my sir name is Bansal.")

let x="Hemant";
console.log(x.length)//.length help us to find length of string
console.log(x.toUpperCase())//these operation doesn't change x.
console.log(x.toLowerCase())
console.log(x)
console.log(x.slice(0,2))//He
console.log(x.slice(3))//ant
let y="Hemant Bhai"
let z=y.replace("Bhai","Bhau")
console.log(z)//Hemant Bhau
let a=x.concat(y)
console.log(a)//HemantHemant Bhai
let b="  Hemant    "
let c=b.trim()//remove extra spaces
console.log(c)
//strings are immutable

//Practice set - 4
//Q1-->What will the following print in java script: console.log("har\"".length)
console.log("har\"".length)//4
