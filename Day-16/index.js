//Date:03/02/2026
//Given 5 boxes and assign random color and random background color to each box using DOM concepts
// function random_color(){
//     x=Math.ceil(Math.random()*8)
//     if (x==1){
//         color="red"
//     }
//     else if (x==2){
//         color="orange"
//     }
//     else if (x==3){
//         color="green"
//     }
//     else if (x==4){
//         color="blue"
//     }
//     else if (x==5){
//         color="yellow"
//     }
//     else if (x==6){
//         color="brown"
//     }
//     else if (x==7){
//         color="pink"
//     }
//     else if (x==8){
//         color="voilet"
//     }
//     return color
// }
// y=document.getElementsByClassName("box")
// Array.from(y).forEach((e)=>{
//     e.style.backgroundColor=random_color()
//     e.style.color=random_color()
// })

let boxes=document.querySelector(".container").children
function random_color(){
    let val1=Math.ceil(Math.random()*255)
    let val2=Math.ceil(Math.random()*255)
    let val3=Math.ceil(Math.random()*255)
    // return rgb(val1,val2,val3)//this doesn't work
    return `rgb(${val1},${val2},${val3})`
}
Array.from(boxes).forEach(e=>{
    e.style.backgroundColor = random_color()
    e.style.color = random_color()
})