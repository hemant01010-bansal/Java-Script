//Date-07/03/2026
//API-Application Programming Interface
const URL="https://catfact.ninja/facts";
let promise=fetch(URL);
console.log(promise);
let fact=document.querySelector("#fact");

const getFacts=async()=>{
    let response=await fetch(URL);
    console.log(response)
    fact.innerText=response;
    let data=await response.json();
    console.log(data)
    console.log(data.data);
    console.log(data.data[0]);
    console.log(data.data[0].fact);
    fact.innerText+=data.data[3].fact;
    fact.innerText+=`<br></br>${data.data[4].fact}`;
}

const getFact=()=>{
    let response=fetch(URL);
    console.log(response)
}

getFacts();
getFact();

//Date-08/03/2026
//java script is of asynchronous nature means it doesn't wait for anyone to complete their task , if that task is a promise or saying that i am a promise and tell JS that you trust upon me that i return a value later and JS simultaneously run other code 

function GetFacts(){
    fetch(URL)
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        console.log(data);
    })
}

GetFacts();

//HTTP response status code
//informational response (100-199)
//successful response (200-299)
//redirection message (300-399)
//client error response (400-499)
//server error response (500-599)