//Date-29/01/2026
//JS exercise 11, in YT playlist
//WAP to make a factorial calculator of a number using reduce and for loops.

//Method-1-->for loop
let n=5;
let factorial=1;
for (i=1;i<n+1;i++){
    factorial*=i;
}
console.log(factorial)

//Method-2-->reduce method
let nums=[];
for (i=1;i<n+1;i++){
    nums.push(i)
}
factorial=nums.reduce((acc,curr)=>acc=acc*curr)//acc-->accumulator, curr-->current
console.log(factorial)

/*Good, By @codewithharry*/
function fact(number){
    let nums=Array.from(Array(number+1).keys())
    let fact=nums.slice(1,).reduce((acc,curr)=>acc*curr)
    return fact
}

let x=Array(5).keys()//Array(5)-->this make a empty of length 5 [undefined,undefined------]
console.log(x)



x=fact(5)
console.log(x)//120

for (let i of Array(6).keys()){ //.keys()-->doesn't return an array, it returns an iterator of indexs
    console.log(i)              //so it return values from 0 to number-1
}

for (let i of ['a','b','c','d']){ //for of gives values
    console.log(i)//a //b //c //d
}

for (let i in ['a','b','c','d']){ //for in gives indexs
    console.log(i)//0 //1 //2 //3
}


document.title = "EVS Today's List"
console.log(document.title)
console.log(document.body)
document.body.style.backgroundColor="green"