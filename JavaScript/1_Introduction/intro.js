console.log("I am ExternalJavascript");

// how many ways we can declare avariable

// ! 1.let

let myname  // variable declaration

myname="Chandru"   // variable initiaization 

let myage=21    // variable declaration and initialization


console.log(myname);
console.log(myage);


// 2.var
var ph_no=9876543210
var city

city="chennai"

console.log(ph_no);
console.log(city);

// In let keyword redeclatration not posssible but we can do with var  redeclaration in possible //


const id=222107776
console.log(id);

// Reinitialization is not possible in const keyword  //


// Data Types

//   In js we have two types of data types

//  !.primitive Data Types
//       !) number dataTypes
let eid=222
let salary=23284.93

//  ! typeof 

//   type of operator is used to know the type of the variable.

console.log(eid);
console.log(typeof eid);

 //       !!) String dataTypes


 let emp1="dinga"
 let emp2='dingi'
 var emp3=`manga`

 console.log(typeof emp1);
 console.log(typeof emp2);
 console.log(typeof emp3);


//      !!!)boolean


let ismarried=false;
console.log(typeof ismarried);

let haschild= true
console.log(typeof haschild);

//       !V) undefined
let ph

console.log(typeof ph);

//  Any Variable declared but not initialized,is called undefined.
//  typeof undefined is also  undefined

//!  V)null


//  the varible initialized with null 
//  typeof null is object

let empsal=null
console.log(empsal)
console.log(typeof empsal)

// !   V!)bigint



let count=3n
console.log(count);
console.log(typeof count)


//  ! non primitive data types
//   !) Array

let arr=[10,`chan`,true,undefined,[20,30]]
console.log(arr);



 //  !!)function

    function display(){
        console.log("I am Display Function")
    }
    display()
    

 //   !!!)Object
     
     let player={
        name:"Chandru",
        age:21,
        loc:"Gpd"

     }
     console.log(player)

     

 
 // ! variable hoisting


 // if we are accessing any variable before its declaration , and the variable has declared by var keyword then its declaration part will be moving to the top and it will give the output has undefined .it is called variable hoisting
 
 // variable hoisting is possible for only var keyword not for let and const
         



   




