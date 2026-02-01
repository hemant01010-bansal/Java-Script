let boxes=document.getElementsByClassName("box")
console.log(boxes)//HTMLCollection(6) [div.box, div.box, div.box, div.box, div#blue-box.box, div.box, blue-box: div#blue-box.box]
boxes[2].style.backgroundColor="red"
document.getElementById("blue-box").style.backgroundColor="blue"
document.querySelector(".box").style.backgroundColor="grey"//.querySelector select first element for the given css selector and return it 
let x=document.querySelectorAll(".box")//it return a array so we can't directly apply styles and properties, but yes with indexs we can apply
console.log(x)//[div.box, div.box, div.box, div.box, div#blue-box.box, div.box]
document.querySelectorAll(".box")[5].style.backgroundColor="pink"
document.querySelectorAll(".box").forEach(e=>{
    e.style.backgroundColor="orange"
})
let y=document.getElementsByTagName("div")//return all the elements with given tag name
console.log(y)//HTMLCollection(7) [div.continer, div.box, div.box, div.box, div.box, div#blue-box.box, div.box, blue-box: div#blue-box.box]
console.log(y[5].matches(".box"))//true
console.log(y[5].matches("#blue-box"))//true , .matches check if the element matches given css selector
console.log(y[2].matches("#blue-box"))//false
console.log(document.querySelector("body").contains(document.querySelector(".container")))//true ,.contains check if body contains container or not
console.log(document.querySelector(".container").contains(document.querySelector(".box")))//true
console.log(document.querySelector(".box").contains(document.querySelector(".box")))//true
console.log(document.querySelector(".box").contains(document.querySelector(".container")))//false
let blueBox = document.getElementById("blue-box");
console.log(blueBox.closest(".box"));//<div id="blue-box" class="box" style="background-color: orange;">some text 4</div>
const nums=[5,7,3,12]
console.log(nums.slice(2))
let acc=0
nums.forEach((value)=>{
    acc+=value
})
console.log(acc)
let squares=nums.map((val)=>{
    return val*val
})
console.log(squares)
const nums2=[1,2,3,4,5,6]
let even_nums=nums2.filter((val)=>{
    if (val%2==0){
        return true
    }
    else{
        return false
    }
})
console.log(even_nums)
let nums3=[5,10,2,8]
let sum=nums3.reduce((acc,curr)=>{
    acc+=curr
    return acc
},0)
console.log(sum)