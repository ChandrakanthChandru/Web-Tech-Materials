console.log(`function in javascript`);


//  ! How To Create Function


function display(){
    console.log(`I am display function`);
}
display()

// ! Function with parameter

function add(a,b){

    console.log(`The addition of ${a} and ${b} is ${a+b}`);
    
}

add(100,1)
add(101,1098)

// ! Function with return keyword


    //  ! 1) Named fuunction

function multiply(a,b) {

    return a*b  
}
let res=multiply(10,3)

console.log(res);

console.log(multiply(10,10));


function swap(num1,num2){
    

    console.log("Before swapping")
    console.log(`num1 value is :${num1}`);
    console.log(`num2 value is :${num2}`);
    
    
    let temp=num1
    num1=num2
    num2=temp

    console.log("After Swapping swapping")
    console.log(`num1 value is :${num1}`);
    console.log(`num2 value is :${num2}`);
}

console.log(swap(190,720));


//   ! 2) Anonymous function
 
// the function does not have any name is called as anonymous function


//  ! 3) function with expression


let hello= function()
{
    console.log("hellow how are you")
}
hello()


let oddeven=function(a){
   if(a % 2 == 0)
    {
       console.log(`${a} is even number`);
    }
    else
    {
     console.log(`${a} is odd number`);
    }
      
}

oddeven(9)
oddeven(108)


// ! 4) Arrow Function


let sub=(a,b)=>{

   return a-b

}

let res1=sub(50,40)

console.log(res1);


let square= (v,p)=>{
    for(let i=1;i<=v ;i++)
    {
        v=i*p
        return v
    }
}
console.log(square(5,2));


//  ! 5.Nested function

let outer=()=>{
    console.log("I am outer function");

     let inner=()=>{

        console.log(" i am inner function");
    }
 inner()
}

outer()



// !) lexical scoping


// /in nested function ,inner function can access all the properties of outer function but the outer unction can't access the propertirs of inner function .it is called lexical scopping

let parent=()=>{
    let a=10

    let child=()=>{
        let b=20
        console.log(`the value of a is ${a} `);
        console.log(`the value of b is ${b} `);//in child function we can able to access parent properties
        
    }
    // console.log(b); in parent function we can't able to access child properties
    child()
    
}
parent()


//  ! 6) Higher Order Function ,Calback Function

//  any function that takes another function as parameter is called as Higher order Function

// the function is sent to the higher-order-function as parameter is called call back function


let hi=()=>{
    console.log("i am hi function.......");
    
}

let bye=(a)=>{
    a()
    console.log("i am bye function....");
    
}

bye(hi)

 bye( ()=> {
    console.log("i am call back function");

});



//  ! 7.IIFE (immediate invoke function expression)


(
    function(a,b)
    {
        console.log("IIFE");
        console.log(a+b);
        
    }
)(10,20)



let calci=(a,b)=> a*b

console.log(calci(10,10));
