//Date-07/02/2026
//Date-09/02/2026
//JS exercise-13
//like the image we see in card.png folder we have to make that, user give us title name, duration, chanel name, thumbnail etc and all.

function createCard(title, cName, views, monthsOld, duration, thumbnail){
    // Finish this function
    let html=`<div class="container">
        <div class="thumbnail">
            <image src="${thumbnail}" alt="thumbnail"></image>
            <div class="capsule">
                ${duration}
            </div>
        </div>
        <div class="text">
            <h1>${title}</h1>
            <p>${cName} . ${views} views . ${monthsOld} months ago</p>
        </div>
    </div>`
    document.querySelector(".card").innerHTML = document.querySelector(".card").innerHTML + html
}

createCard("My first video","Hemant Bansal",500,5,"10:00","https://i.ytimg.com/vi/tcQDnqRakxk/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLCJ36Zj60XhC_90S5IwO-XVHpf83w")

createCard("About Badminton","Hemant Bansal",1000,3,"6:00","https://i.ytimg.com/an_webp/QqL6hfV-KoM/mqdefault_6s.webp?du=3000&sqp=CIf0oMwG&rs=AOn4CLBzz9AOgzPmM1ZOfTc59xH8BdDD_g")

createCard("About me","Hemant Bansal",1000,3,"6:00","https://i.ytimg.com/an_webp/QqL6hfV-KoM/mqdefault_6s.webp?du=3000&sqp=CIf0oMwG&rs=AOn4CLBzz9AOgzPmM1ZOfTc59xH8BdDD_g")