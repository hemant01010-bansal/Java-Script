//Date: 23/01/2026
//Lec-63(Arrays)
const arr=[32,9,'Hemant']
console.log(arr)
console.log(arr[0]);
console.log(arr.length)
arr[0]="Bansal"
console.log(arr)
//in java script arrays are objects, the type operator returns object
//Arrays methods
//(1).tostring()-->convert an array to string of comma seperated values
let n=[1,7,true,'me']
console.log(n.toString())//1,7,true,me
//(2).join()-->joins all the array elements using a seperator
let n2=[1,7,true,'me']
console.log(n2.join("-"))//1-7-true-me
//(3).pop()-->remove last element from the array
let n3=[1,7,true,'me']
n3.pop()
console.log(n3)//[1, 7, true]
//(4).push()-->add a new element at the end of the element
let n4=[1,7,true,'me']
n4.push(false)
console.log(n4)//[1, 7, true, 'me', false]
//(5).shift()-->remove first element and return it
let n5=[1,7,true,'me']
n5.shift()
console.log(n5)//[7, true, 'me']


console.log("Loopingsssssssss")
const a=[92,45,39]
a.forEach((value,index,array)=>{
    console.log(value)
    console.log(index)
})