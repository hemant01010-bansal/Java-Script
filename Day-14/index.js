console.log(document.body)//-->gives body tag and it's content.
console.log(document.body.childNodes)//[text, div.container, text, script]
//text referes to space between two tags.
console.log(document.body.childNodes[1])//<div class="container">…</div>
console.log(document.body.childNodes[1].childNodes)//[text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]
console.log(document.body.childNodes[1].childNodes[1])//<div class="box">box1</div>
console.log(document.body.childNodes[1].childNodes[1].nextSibling)//#text
console.log(document.body.childNodes[1].childNodes[1].nextElementSibling)//<div class="box">box2</div>