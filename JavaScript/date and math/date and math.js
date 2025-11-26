

let clock=()=>{


    let now =new Date()
    let time=now.toLocaleTimeString()
    let h1=document.querySelector(".time")
    h1.innerHTML=time
    
}
clock()

setInterval(clock,1000)




