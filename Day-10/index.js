//Date: 25/01/2026
//array methods
//(3).pop()-->remove last element from the array
let a1=[10,20,30,40]
a1.pop()
console.log(a1)//[10, 20, 30]
//(4).push()-->adds a new element at the end of the array
let a2=[10,20,30,40]
a2.push('Hemant Bansal')
console.log(a2)//[10, 20, 30, 40, 'Hemant Bansal']
//(5).shift()-->remove first element and returns it
let a3=[10,20,30,40]
x=a3.shift()
console.log(a3)//[20, 30, 40]
console.log(x)//10
//(6).unshift()-->adds element to the begining, returns new array length
let a4=[10,20,30,40]
x=a4.unshift(293)
console.log(a4)//[293, 10, 20, 30, 40]
console.log(x)//5-->length after adding a element
//(7)delete-->array elements can be deleted using delete operator
let a5=[10,20,30,40]
delete a5[1]
console.log(a5)//[10, empty, 30, 40]
//(8).concat()-->used to join arrays to the given array
let a6=[10,20,30,40]
let a7=[10,20,30,40]
let a8=[10,20,30,40]
a6.concat(a7,a8)
console.log(a6)//[10, 20, 30, 40],a6 doesn't change because the '.concat()' method returns a new array, doesn't change the existing arrays
x=a6.concat(a7,a8)
console.log(x)
//(9).sort()-->used to sort an array alphabetically
let a9=[4,1,12,7,2]
a9.sort()//modifies the original array
console.log(a9)