//Date-28/01/2026
//Array methods
//4 reduce -->reduce an array to a single value
const nums1=[1,8,2,9]
x=nums1.reduce((acc,curr)=>acc+curr)
console.log(x)

//5 Array from-->used to create an array from any other object
let str="Hemant"
let arr=Array.from(str)
console.log(arr)

let arr2=Array.from({length:5})
console.log(arr2)//[undefined, undefined, undefined, undefined, undefined]

//6 for of-->can be used to get the values from an array
let arr3=[10,20,30]
for (let x of arr3){
    console.log(x)
}

for (let ch in "hemant"){
    console.log(ch)
}

//7 for in-->can be used to get the keys from an array
let arr4=[10,20,30]
for (let i in arr4){
    console.log(i)
}
