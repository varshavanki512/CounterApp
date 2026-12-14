//let number=document.getElementById("one")
//let count=0
//
//function increment(){
//    count++
//    number.innerText=count
//}
//function decrement(){
//if(count>0){
//    count--
//    number.innerText=count
//}
//}
//function reset(){
//    count=0
//    number.innerText=count
//}



//let number=document.getElementById("one")
//let b=document.getElementById("plus")
//let c=document.getElementById("minus")
//let d=document.getElementById("reset")
//let count=0;
//
//function increment(){
//    count++
//    number.innerText=count
//}
//function decrement(){
//if(count>0){
//    count--
//    number.innerText=count
//}
//}
//function reset(){
//    count=0
//    number.innerText=count
//}
//
//b.onclick=increment;
//c.onclick=decrement;
//d.onclick=reset;



let number=document.getElementById("one")
let b=document.getElementById("plus")
let c=document.getElementById("minus")
let d=document.getElementById("reset")
let count=0;

function increment(){
    count++
    number.innerText=count
}
function decrement(){
if(count>0){
    count--
    number.innerText=count
}
}
function reset(){
    count=0
    number.innerText=count
}

b.addEventListener("click", increment);
c.addEventListener("click", decrement);
d.addEventListener("click", reset);