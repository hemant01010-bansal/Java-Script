console.log("Some text.");

let age = 10;

if (age>=18){
    console.log("can vote.");
}
else{
    console.log("can't vote.");
}

/////////////////////////////////////////////

if (age>=0 && age<=10){
    console.log("A valid age but can't vote.")
}
else if (age>10 && age<18){
    console.log("You are a kid.")
}
else if (age>=18){
    console.log("Eligible for vote!")
}
else{
    console.log("Invalid age.")
}

let a = 9;
let grace = 2;
console.log(a+grace);  //11
console.log(a-grace);  //7
console.log(a*grace);  //18
console.log(a**grace); //81
console.log(a/grace);  //4.5
console.log(a%grace);  //1

(age>=18) ? console.log('valid') : console.log('not valid')  //this use ternary(conditonal) operator.
//condition ? expression_if_true : expression_if_false;
/*    //line 36 code is explained or work same as this code.
if (age>=18){
    console.log("valid");
}
else{
    console.log("not valid")
    }
*/


    //Chapter-2, Practice set
//Q1-->Use a logical operator to find whether the age of a person lies b/w 10 & 20?
let age1 = 20;
if (age1>=10 && age1<=20){
    console.log("Number lies b/w 10 & 20.")
}
else{
    console.log("Number is not lies b/w 10 & 20.")
}

//Q2-->Demonstarate the use of switch case statements in JS

//Q3-->Write a JS program to find whether a number is divisible by 2 and 3
let a2 = 21;
if (a2%2==0 && a2%3==0){
    console.log("The number is divisible by both 2 and 3.")
}
else{
    console.log("The number isn't divisible by both 2 and 3.")
}

//Q4-->Write a JS program to find whether a number is divisible by 2 or 3
let a3 = 21;
if (a3%2==0 || a3%3==0){
    console.log("The number is divisible by both 2 or 3.")
}
else{
    console.log("The number isn't divisible by both 2 or 3.")
}

//Q5-->Print "you can drive" or "you can't drive" based on age being greater than 18 using ternary operator
let a4 = 21;
(a4>=18) ? console.log("you can drive") : console.log("you can't drive")