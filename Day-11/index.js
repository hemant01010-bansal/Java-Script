//Date-26/01/2026
//(10).splice()-->splice can be used to add new items to an array, modifies the array
//index-->  0 1 2 3 4 5 6 7 
const nums=[1,2,3,4,5,6,7,8]
nums.splice(2,4,23,24,293) //const stops reassignment, not mutation
//2-->position to add
//4-->no. of elements to remove
//23,24,293-->no.s to be added
console.log(nums)//[1, 2, 23, 24, 293, 7, 8]
//(11).slice()-->slices out a piece from an array, it create a new array
//syntax:.slice(start_index,end_index)
let nums1=[290,291,292,293,294]
x=nums1.slice(2)
console.log(nums1)//[290, 291, 292, 293, 294]
console.log(x)//[292, 293, 294]
x=nums1.slice(1,3)
console.log(x)//[291,292]

//Looping through arrays
//1 forEach loop-->calls a function once for each element
let nums2=[290,291,292]
nums2.forEach((value,index,array)=>{
    console.log(value,index)
})
//2 map()-->creates a new array by performing some operation on each array element.
let nums3=[2,3,5,8]
let nums3_doubled=nums3.map(n=>n*2)
console.log(nums3_doubled)//[4, 6, 10, 16]

let squares=nums3.map((value,index,array)=>{
    return value*value
})
console.log(squares)//[4, 9, 25, 64]
//3 filter()-->filter an array with values that passes a test, filter doesn't change the original array
const nums4=[1,2,3,4,5,6]
const nums4_even=nums4.filter(n=>n%2==0)
console.log(nums4_even)//[2, 4, 6]

let nums4_odd=nums4.filter((value,index)=>{
    return value%2==1
})
console.log(nums4_odd)//[1, 3, 5]
//4 reduce-->reduce an array to a single value
let nums5=[1,9,10,25,5]
let sum=nums5.reduce(add)
console.log(sum)