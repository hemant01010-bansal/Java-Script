//Date: 23/01/2026
//Lec-62-->Question
//Lec-64-->Solution
//JS Exercise 10, create a bussiness name generator by combinig list of adjectives and shop name and another word
/*
Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub
*/

function find_adj(){
    let adj1="Crazy";
    let adj2="Amazing";
    let adj3="Fire";
    let x=Math.random()*3//give a random value b/w 0 to 3, 3 itself isn't include, but 0 is include
    let y=Math.ceil(x)//give the ceil of x
    console.log(y)
    if (y==1){
        return adj1
    }
    else if (y==2){
        return adj2
    }
    else if (y==3){
        return adj3
    }
}

function find_shop_name(){
    let shop_name1="Engine";
    let shop_name2="Foods";
    let shop_name3="Garments";
    let x=Math.random()*3
    let y=Math.ceil(x)
    console.log(y)
    if (y==1){
        return shop_name1
    }
    else if (y==2){
        return shop_name2
    }
    else if (y==3){
        return shop_name3
    }
}

function find_another_word(){
    let another_word1="Bros";
    let another_word2="Limited";
    let another_word3="Hub";
    let x=Math.random()*3
    let y=Math.ceil(x)
    console.log(y)
    if (y==1){
        return another_word1
    }
    else if (y==2){
        return another_word2
    }
    else if (y==3){
        return another_word3
    }
}

adj_value=find_adj()
shop_name_value=find_shop_name()
another_word_value=find_another_word()
console.log(adj_value+" "+shop_name_value+" "+another_word_value)