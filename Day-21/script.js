//Date-22/02/2026
function calculator(a,b,sumCallback){
    sumCallback(a,b);
}

calculator(1,2,(x,y)=>{
    console.log(x+y);
})

const hello=()=>{
    console.log("Hi, Hemant.");
}

setTimeout(hello,2000);

function getData(dataID,getnextData){
    setTimeout(()=>{ //after 2sec setTimeout function read the code written inside it
        console.log("Data:",dataID);
        if (getnextData){
            getnextData() //read code and call function and the function console the id after 2sec 
        }
    },2000);
}
//Date-27/02/2026
//call back hell
getData(492,()=>{
    getData(2689,()=>{
        getData(34821)
    })
})

//Date-28/02/2026
//Promises
let promise=new Promise((resolve,reject)=>{
    console.log("Hi i am a promise.")
    // resolve("recieved")
    reject("not accepted")
})

function GetData(dataID,getnextData){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log(dataID)
            resolve("success")
            if (getnextData){
                getnextData()
            }
        },4000)
    })
}

const getPromise=()=>{
    return new Promise((resolve,reject)=>{
        console.log("I am Promise.");
        resolve("success")
    })
}

let x=getPromise();
x.then((res)=>{
    console.log("promise fulfilled",res);
})
x.catch((err)=>{
    console.log("rejected",err)
})