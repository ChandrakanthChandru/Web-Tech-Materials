let btn1=document.querySelector(".btn1")

btn1.addEventListener("click",()=>{
    alert("Button 1 clicked")
})

let btn2=document.querySelector(".btn2")

btn2.addEventListener("click",()=>{
    alert("Button 2 clicked")
})


let card1=document.querySelector(".card1")

let card2=document.querySelector(".card2")

card2.addEventListener("click",()=>{
    card2.innerHTML=card1.innerHTML
    
})
card2.addEventListener("click",()=>{
    card1.innerHTML=" "
})

card1.addEventListener("click",()=>{
    card1.innerHTML=card2.innerHTML
})
card1.addEventListener("click",()=>{
    card2.innerHTML=" "
})


let keypress=document.querySelector(".artinput")

keypress.addEventListener("keypress",()=>{
    console.log("key pressed");
    
})
keypress.addEventListener("keyup",()=>{
    console.log("key UP");
    let output=document.querySelector(".output")
    output.innerHTML=e.target.value
})
    
