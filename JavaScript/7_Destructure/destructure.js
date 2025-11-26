
let student={
    sname:`chandrakanth`,
    age:22,
    phno:9090907323,
    email:`xyz@gmail.com`,
    city:`gpd`
}

console.log(student.sname);



// ! Object Destructure


console.log(`                         This is Object Destructure`);

let {sname, age,phno,email,city}=student

console.log(email);
console.log(city);

// ! Array Destructure

console.log('  ');

console.log(`                         This is Array Destructure`);
let a1=['java','sql','webtech',`advancejava`,`react js`]

let [a,b,c,d,e]=a1
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);

console.log('  ');



// !  Rest Parameter

// the rest parameter is used to group the remaining elements into an Array

// it collects "the rest" of an arguments that were not explicitly specified

// the rest parameter is represented by three Dots(...)

console.log('                          Rest Parameter');
let display=(a,b,c,...d)=>{
    console.log(a);
    console.log(b);
    console.log(c);
    console.log(d);
    
}

display(1,2,3,4,5,6,7,6,54)
console.log(' ');

// ! Spread Operator

// The Spread Operator in javascript allows to expand an Array,object, or iterable into individual ElementInternals.

// its ofen used to copy , merge, or pass elements

// The Spread Operator will represnented by three DOMStringList(...)





console.log('                          Spread Operator');

let c1=[1,2,3,4]
let c2=[5,6,7,8]
let c3=[...c1,...c2]

console.log(c3);



let arr=[`html`,`css`,'js']

let [...subjects]=[...arr]

console.log(subjects);
console.log(' ');

// ! Shallow Copy

// A Shallow copy of an object is a new Object that is a copy of the original ,but it only copies the references of nested objects instead of creating new instances 

// This means that if the original object contains another object as a property ,changes to the nested object in the copy will affect the original and vice versa 

console.log('                          Shallow Copy');
let arr1=[1,2,3,4,5]

console.log(arr1);

let copy=arr1

copy.push(100)
 
console.log(copy);
console.log(arr1);
console.log(' ');


// ! Deep Copy

// A deep copy creates a completely independent clone of the original object ,including all nested objects .Changes to the copied object do not affect the original.
console.log('                          Deep Copy');

let arr2=[1,2,3,4]
let copy1=JSON.parse(JSON.stringify(arr2))

console.log(arr2);
copy1.push(100)

console.log(copy1);
console.log(arr2);








