//loops
//we use loops to perform a task no. of times
/*Types of loops in JS
-for loop
-for in loop
-for of loop
-while loop
-do while loop
*/
//for loop
let a=1;
for (a=1;a<=5;a++){
    console.log(a)
}

//for in loop
ob={
    name : "Hemant Bansal",
    age : 18
}
for (key in ob){
    value=ob[key]
    console.log(key,":",value)
}

//for of loop
 // for (var of iterable){
 //     //our code
 // }

//while loop
let a2=1;
while (a2<=5){
    console.log(a2)
    a2++
}

//do while loop
let a3=10;
do{
    console.log(a3);
    a3+=2
}
while (a3<=20)

//In js an error: 'Nan' means not a number

//Functions
/*
syntax:
function function_name(parameter1,parameter2){
    code
}
*/
function greet(person_name){
    console.log("Hi ",person_name,", you are a nice person.")
    console.log("Hi ",person_name,", you are a good and a great person.")
    console.log("Hi ",person_name,", you are a very very very rich person.")
}

greet("Hemant Bansal")

function add(d1,d2,d3=2){
    console.log("The sum of"+d1+","+d2+","+d3+"is:"+d1+d2+d3);
    return d1+d2+d3
}

add(2,2)
add(2,2,6)

const addition = (d1,d2)=>{
    console.log(d1+d2)
}

addition(5,5)

//ch-3, Practice set
//Q1-->Write a program to print the marks of a student in an object using for loop
//given object: obj={harry:98,rohan:70,aakash:76}
obj={harry:98,rohan:70,aakash:76}


//Q2-->Write the program in q1 using for in loop.
obj={harry:98,rohan:70,aakash:76}
for (key in obj){
let value=obj[key];
    console.log("The marks of "+key+" is:"+value+".")
}

//Q3-->WAP to print "try again" until the user enters the correct number.
let a1 = prompt("Enter a number:")
while (a1!=18){  //the operator '!=' doesn't check the type it check only it's value, in prompt the number is string not a integer
    console.log("try again") // '!==' this operator check both type and value
    a1 = prompt("Enter a number:")
}
console.log("yeeh!!! you find the number that is '18'.")

//Q4-->WAP a function to find mean of 5 number.
let b2 = 5;
let b3 = 9;
let a4 = 22;
let a5 = 81;
let a6 = 56;
console.log("The mean of these 5 numbers are:",(b2+b3+a4+a5+a6)/5)