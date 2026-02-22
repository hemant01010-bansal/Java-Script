console.log("start")
setTimeout(()=>{
    console.log("middle")
},2000)
console.log("end")
//java script is of asynchronous nature, means JS doesn't wait for long task to complete before moving to next task like here JS doesn't 
// wait for setTimeout function to complete it and move to next statement

function greet(){ //function declaration , can call before declaration
    console.log("Have a good day!")
}
greet()

const greet2=()=>{ //arrow function assigned to a variable , called after declaration
    console.log("Have a safe journey!")
}
greet2()

function sum(a,b){
    console.log(a+b);
}

function calculate(a,b,funcName){
    funcName(a,b);
}

calculate(5,10,sum)