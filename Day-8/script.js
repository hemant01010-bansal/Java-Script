//Date: 22/01/2026
//cotinue Practice set - 4
//Q2-->Explore the includes, starts with & ends with function of a string
let a="Hemant Bansal"

//.includes("text")-->give true if text is include in super string like a
console.log(a.includes("Bansal"))//true

//.startsWith("text")-->give true if the string start with 'text'
console.log(a.startsWith("He"))//true

//.endsWith("text")-->give true if the string ends with 'text'
console.log(a.endsWith("Bansal"))//true
console.log(a.endsWith("asdf"))//false

//Q3-->WAP to convert a given string to lowercase
let b="The capital of India is Delhi."
console.log(b.toLowerCase())
console.log(b.toUpperCase())
console.log(b.length)

//Q4-->Extract the amount out of this string 'Please give Rs 1000'.
let c="Please give Rs 1000";
for (ch of c){
    console.log(ch)
}
// console.log(c[3])
// c.replace("Please","Thanks")
console.log(c.replace("Please","Thanks"))

//Q5-->Try to change 4th character of a given string, would you able to do it?
let d = "Please give Rs 1000";
d.replace(d[3],"Z");//JS ignores both lines(37,38) because strings are immutable & we can't change it's value
d[3]="Z"
console.log(d)
//so we can't change d 4th character but in console we use 'replace' keyword & print the replace value.

console.log(d.replace(d[3],"Z"))//output: PleZse give Rs 1000
