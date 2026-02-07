alert("We now learn JS variables!");
console.log("Some Text.");
var a = 4;            //From here we see that reintilazied is allowed & don't give error 
var a = 95; //value of a is now 95
let c = 3;
var d = "Hemant Bansal";
var e = true;
console.log(a+c);
console.log(a,d,e);
console.log(typeof a,typeof d,typeof e);

const a1 = 6;  //By using const the value of a1 is constant
// a1=a1+1  //by adding 1 in a1 doesn't put any effet on value of a1.

//var is globally scopped, not safe to use, can be overwrite in while doing programming
//let is block wise

//To reintilazie var is allowed but to reintilazie let is not allowed it give us error

//But reassingment is possible in both var & let

var a2 = 20;
var a2 = 25;  //possible
a2 = 30 //reassingment is possible

let a3 = 16;
// let a3 = 32; //it show us error because redeclaration isn't allowed
a3 = 32 //but reassingment is allowed

//Primitive data type & object
//Primitive data type are set of basic data type in JS 
//There are 7 primitive data type in JS:null,number,string,symbol,undefined,boolean,bigint
//bigint is used to store bid data

let b1 = 10;  //type is number
let b2 = "Hemant Bansal";  //type is string
let b3 = false;  //type is boolean
let b4 = "$";
let b5 = undefined;  //type is undefined
let b6 = null;  //type is object
console.log(b1,b2,b3,b4,b5,b6);
console.log(typeof b1,typeof b2,typeof b3,typeof b4,typeof b5,typeof b6);

let ob = {
    name : "Hemant Bansal",
    "job code" : 65842  //if in key there is a space then we use paranthesis("")
}

console.log(ob);
console.log(typeof ob);

