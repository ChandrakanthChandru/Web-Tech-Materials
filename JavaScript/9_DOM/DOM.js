// ! 1. how to target element 


//?   Target by the id

let logo=document.getElementById("logo")

console.log(logo);


// ! 2.Target by the class

let boxes=document.getElementsByClassName("box")
console.log(boxes);

let secondbox=boxes[1]

console.log(secondbox);



// ! 3. Target by the tag name

let list=document.getElementsByTagName("li")

console.log(list);

let list1=list[2]
console.log(list1);


let btn=document.getElementsByClassName("btn")
console.log(btn);
console.log(btn[0]);



let h1=document.getElementsByClassName("h1")
console.log(h1[0]);

// ! 4. document.querySelector()

let logo2=document.querySelector(`#logo`)
console.log(logo2);



let list2=document.querySelector('li')
console.log(list2);

let box1=document.querySelector('.box')
console.log(box1);

let buton=document.querySelector('.btn')
console.log(buton);


let all=document.querySelectorAll('.box')
console.log(all);

console.log(all[0]);


// ! inner text, inner html

console.log(secondbox.innerText);

console.log(secondbox.innerHTML);


let thirdbox=boxes[2]
console.log(thirdbox);


thirdbox.innerHTML='<h1>i am box 3</h1><p>hi i am box 3 from dom</p>'



// ! how to style   

let loginbtn=document.querySelector(".btn")
console.log(loginbtn);


loginbtn.style.backgroundColor="red"
loginbtn.style.padding="10px"

loginbtn.style.color="white"
loginbtn.style.width="70px"
loginbtn.style.height="40px"

loginbtn.style.fontSize="20px"

loginbtn.style.boxShadow="2px 2px 3px 2px white "
loginbtn.style.border="0px"


let section=document.querySelector('section')


section.classList.add("con2")

console.log(section.classList);

section.classList.remove("se")
console.log(section.classList);



let button=document.createElement("button")
button.innerText="This is js"
// section.before(button)
// section.after(button)
// section.append(button)
section.prepend(button)

button.style.backgroundColor="silver"
button.style.color="blue"
button.style.border="0px"
button.style.borderRadius="3px"
button.style.height="20px"
button.style.boxShadow="1px 0px 0px 3px white"


let div=document.createElement("div")
div.innerHTML="<h2>Hi i am Added by js</h2>"

section.after(div)
div.classList.add("d1")
console.log(div.classList);

let h2=document.getElementsByClassName("d1")
console.log(h2);
h2[0].style.textTransform="uppercase"
 
