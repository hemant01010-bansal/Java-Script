let button=document.getElementById("btn")
button.addEventListener("click",()=>{
    document.querySelector(".box").innerHTML="now the content is changed!"
})

button.addEventListener("dblclick",()=>{
    document.querySelector(".box").innerHTML+="<br>i notice that you double click."
})

button.addEventListener("keydown",(e)=>{ //e is just a parameter name, it represent the event object that the browser create automatically and passes to our function
    console.log(e)
})

button.addEventListener("click",(e)=>{
    console.log(e)
})