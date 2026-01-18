// Date-18/01/2026
/*WAP to make a faulty calculator
This faulty calculator do the following thing:
1.It take input for two numbers
2.It perform wrong operations as following
+ -->-
* -->+
- -->/
/ -->**

It perform wrong operations 10% of the times.
*/
let a = Number(prompt("Enter a numer:"))
let b = Number(prompt("Enter a another number:"))
let operator = prompt("what do you want to do with these numbers(+,-,*,/):")

x=Math.random()
console.log(x)
if (x<0.1){
    if (operator=='+'){
        console.log("Answer:",a-b)
    }
    else if (operator=='-'){
        console.log("Answer:",a/b)
    }
    else if (operator=='*'){
        console.log("Answer:",a+b)
    }
    else if (operator=='/'){
        console.log("Answer:",a**b)
    }
}
else{
    if (operator=='+'){
        console.log("Answer:",a+b)
    }
    else if (operator=='-'){
        console.log("Answer:",a-b)
    }
    else if (operator=='*'){
        console.log("Answer:",a*b)
    }
    else if (operator=='/'){
        console.log("Answer:",a/b)
    }

}