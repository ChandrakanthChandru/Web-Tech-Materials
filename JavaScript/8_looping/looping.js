
// ! for in loop

// it will give the index

// for object it will give key

let arr=[`html`,`css`,`javascript`,`react`,`node`,`express`,`mangodb`]

for(let i in arr)
{
 console.log(i,arr[i]);
 
}
let obj={
    name:`chandrakanth`,
    age:21,
    language:`java`
}

for (let k in obj){
    console.log(k,obj[k]);
    
}


// ! for of loop

// it will give all the elements

// ? it is not possible in object

for(let j of arr)
{
    console.log(j);
    
}


// ! array of object

// variable name: users, keyword: const
const users = [
  {
    id: 1,
    name: "Alice",
    role: "developer",
    skills: ["JavaScript", "Python"]
  },
  {
    id: 2,
    name: "Bob",
    role: "designer",
    skills: ["Photoshop", "Illustrator"]
  },
  {
    id: 3,
    name: "Carol",
    role: "product manager",
    skills: ["Planning", "Communication"]
  }
];

users.map((ele)=>{
    console.log(ele.name.toUpperCase());
    console.log(ele.role);
    
    
})



// ! parseInt() methodis used to convert a given string into integer




let addnumbers=()=>{


    let a=parseInt(prompt("Enter a number 1"))
    let b=parseInt(prompt("enter a number 2"))

    alert("The addition of a and b is:"+(a+b))

}

addnumbers()