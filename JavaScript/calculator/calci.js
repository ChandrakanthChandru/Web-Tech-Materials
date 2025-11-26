let box=document.querySelector("input")

let num=(num)=>{
    box.value+=num;    
}
let c=()=>{
    box.value=""
}
let backspace=()=>{
    let remove=box.value.slice(0,-1)
    box.value=remove
}

let ans=()=>{
    let ans=eval(box.value)
    box.value=ans
}


