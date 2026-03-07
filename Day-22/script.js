//Date-01/03/2026
function getData(dataID){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataID);
            resolve("success");
        },2000);
    });
}

// getData(456).then((res)=>{ //call the 'getData' which return a promise and that promise console data after 2sec, after completion of 
//     console.log(res);      //promise we console 'res' message and call function with dataID-721 and repeat the same thing
//     getData(721).then((res)=>{
//         console.log(res);
//         getData(93814).then((res)=>{
//             console.log(res);
//         })
//     })
// })

getData(1).then((res)=>{
    return getData(2);
}).then(()=>{
    return getData(3);
})

//Date-02/03/2026
//Async 
async function hello(){ 
    console.log("Hello");
}

function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("weather data");
            resolve(200);
        },2000);
    });
}

async function getWeatherData(){
    await api();
    await api();
}

getWeatherData()