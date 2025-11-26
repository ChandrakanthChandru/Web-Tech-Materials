let username=document.getElementById("username")
// console.log(username);

let pwd=document.getElementById("password")
// console.log(pwd);

let register=document.getElementById("btn1")
// console.log(register);
let form=document.querySelector("form")


form.addEventListener("submit",(e)=>{
          e.preventDefault();
        //   console.log("heloo");

        console.log(username.value);
        console.log(pwd.value);

        username.value=""
        pwd.value=""
        
        
      
})

