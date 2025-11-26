let form=document.querySelector("form")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
let username=document.getElementById("username").value
let password=document.getElementById("password").value


// ! Local Storage

localStorage.setItem("userName",username)
localStorage.setItem("userpassword",password)

alert("SignUp done...")
open("./login.html")


  
})

localStorage.setItem("myPh",638368850)

