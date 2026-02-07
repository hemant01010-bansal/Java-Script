//Date-04/02/2026
console.log(document.querySelector(".box"))//select only 1st element have class box//<div class="box">Hey, i am a box.</div>
console.log(document.querySelector(".box").innerHTML)//Hey, i am a box.
console.log(document.querySelector(".container").innerHTML)//       <div class="box">Hey, i am a box.</div>//.innerHTML--> gives the inner
//content of the that element
console.log(document.querySelector(".container").innerText)//Hey, i am a box.//.innerText--> gives only text not any tags
console.log(document.querySelector(".box").innerText)//Hey, i am a box.
console.log(document.querySelector(".box").outerHTML)//<div class="box">Hey, i am a box.</div>//.outerHTML--> it gives innerHTML+the element
// itself
console.log(document.querySelector(".box").tagName)//DIV //.tagName--> give tag name for an element
console.log(document.querySelector(".box").nodeName)//DIV
const comment=document.createComment("This is a comment.")
console.log(comment.tagName)//undefined
console.log(comment.nodeName)//#comment
/*Use .tagName when you're sure you're working with element nodes and only care about the HTML tag
Use .nodeName when you might be dealing with different node types (text, comments, etc.) or want more flexibility*/

//Date-06/02/2026
console.log(document.querySelector(".container").textContent)//        Hey, i am a box.
//.textContent--> gives the inner text of container

console.log((document.querySelector(".container")).hidden)//false//this tell that is element hidden or not?
document.querySelector(".container").hidden=true
//.hidden property hides the element from layout completely or it is equal to display: hidden property in HTML

document.querySelector(".container").hidden=false

console.log(document.querySelector(".box").innerText)//Hey, i am a box.//this line is used to see inner text
document.querySelector(".box").innerText="Hemant Bansal" //this line is used to change the inner text of selected element
console.log(document.querySelector(".box").innerText)//Hemant Bansal

console.log(document.querySelector(".box").hasAttribute("style"))//true
console.log(document.querySelector(".box").getAttribute("style"))//display: flex;
document.querySelector(".box").setAttribute("style","display:inline")
console.log(document.querySelector(".box").getAttribute("style"))//display:inline
console.log(document.querySelector(".box").attributes)//NamedNodeMap {0: class, 1: style, class: class, style: style, length: 2}
document.querySelector(".box").removeAttribute("style")

console.log(document.querySelector(".box").dataset)//DOMStringMap {createdby: 'hemant', conceptby: 'me'}

console.log(document.querySelector(".container").className)//container red bg-green
console.log(document.querySelector(".container").classList)//DOMTokenList(3) ['container', 'red', 'bg-green', value: 'container red bg-green']
document.querySelector(".container").classList.add("asdf")
console.log(document.querySelector(".container").className)//container red bg-green asdf
document.querySelector(".container").classList.remove("asdf")
console.log(document.querySelector(".container").className)//container red bg-green