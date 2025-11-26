let form=document.querySelector("form")
// console.log(form);

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let userName=document.getElementById("username").value
    let password=document.getElementById("password").value

    let username=localStorage.getItem("userName")
    let pass=localStorage.getItem("userpassword")

    console.log(username);
    console.log(pass);
    
    if ((userName === username) && (password === pass))  {
        alert("login success full")
    }
    else{
        alert("Worng user name or password")
    }
    open("./WelcomePage.html")


})



