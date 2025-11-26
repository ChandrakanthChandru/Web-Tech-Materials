

// ! ARRAY

//  array is linear  datastructure where we can store multiple values in contineuous manner

//  in javascript we can store  both homogeneous and heterogeneous data in array


let arr=[10.4 , null , `hello` , undefined,true,()=>{},[2,3,4]]

console.log(arr);


// ! how to know the length of an array

console.log(arr.length);

// ! how to acces element from the array

console.log(arr[2]);



//       ! ARRAY Methods

let players=[`Rahul`,`gill`,`pant`]

//   ! 1.push()

//  push() this method is used to add any element at the end of the array & it will return the length of the  modified array

let play=players.push("Jaddu")

console.log(play);
console.log(players);

//   ! pop()

//  pop() method is used to remove the last of the array & it will return the removed element

let legends=["Gambir",`sachin`,`Dhoni`,`Kappildev`,`Nehara`]

let pop=legends.pop()

console.log(pop);
console.log(legends);



// ! 3.unshift()

//  unshift() this method is used to add any element at the start of the array & it will return the length of the  modified array


let serials=['roja','vani rani','nadhasvaram']

let seri=serials.unshift("pandiyan stores")

console.log(seri);
console.log(serials);



// ! 4.shift()

//  shift()  this method is used to delete starting element from the array

let movies=[`leo`,`dragon`,'3']

let shift=movies.shift()

console.log(shift)
console.log(movies);


//  ! 5.includes()

//  includes()  method is used to check the given element is present or not in the array

//  if the element is presents it returns false otherwise it returns false

let inc=movies.includes(`3`)
console.log(inc)


//  ! 6.insexof()
//  is is used to know the index of the given element. 
// if the element is present it returns the index of the element otherwise it returns -1

let cartoons=[`bheem`,`ben10`,'power rangers',`dragon booster`]

console.log(cartoons.indexOf(`dragon booster`));


// ! 7.concat()

//concat() method is used to add two or more than two arrays and it will return one new array


let arr1=[10,20,30]
let arr2=[40,50,60]
let arr3=arr1.concat(arr2)
console.log(arr3);

let combinedarr=arr2.concat(arr3,[22,33])
console.log(combinedarr);

//  ! 8.join()

// it's used to convert any array  into string

let stringarr=['h','i','f','r','o','m','j','s']
console.log(stringarr.join(" "));


//  ! 9.reverse()

// it's used to reverse the arry
// it will modify original array
// it will return one arry that will be in reverse order. 


let rev=[1,2,3,4,5,6,7,8,9]
console.log(rev);

console.log(rev.reverse());


//  ! 10.slice()


// it will not modify the original array





//  ! 11. splice()
 // by using this method we can remove ,add and modify the array elements
 
 // it can take 3 parameters (Start index,Delete count ,replacementvalue )

 // this method will modify the original array

 let arr4=[10,20,30,40,50,60,70]

//  console.log(arr4);
 

 console.log(arr4.splice(2,1,99));
 console.log(arr4);
 

//  ! HigherOrder Array Methods


// !  1.forEach()

// forEach() is higherOrder array method,it is used for travesing the array

// it will take one callback functions where it can take three parameters (element,index,array) 

// it does not return any


let number=[10,20,30,40,50,60]
console.log("this is for each method");
number.forEach( (ele,i,e)=>{

    console.log(ele,i,e);
    
})

let arr5=[]

number.forEach((ele)=>{
    // console.log(ele+100);

    arr5.push(ele+100);
    
})

console.log(arr5);


// !   2. map()

// map is one higherOrder array method ,it is used to traverse the array and we can perform any operation eith all the elements

// it will take one callback functions where it can take three parameters (element,index,array)  

// it will return one new array

console.log("This is map method");

let map=number.map((ele,indexedDB,array)=>{
    return ele+15
})
console.log(map);

let playe=[`jaddu`,`bumraha`,`siraj`,'kl rahul']

let res1=playe.map((ele)=>{
    return ele.toUpperCase()
})

console.log(res1);

// ! 3.filter()

// filter() is one higherOrder array method ,it is used to traverse & check the condition

// the condition is matching then it will return the element 

// it will take one callback functions where it can take three parameters (element,index,array) 




let res2=number.filter((ele)=>{
    return ele >30
})

console.log(res2);


let sum=0

number.map((ele)=>{
    sum=sum+ele
})
console.log(sum);



// ! 4.reduce()

// / filter() is one higherOrder array method ,it is used to reducing a array into single value

//it can take 4 parameters(accumulator,element,index,array)

let sum2=number.reduce((acc,ele)=>{
    return acc + ele
},10)

console.log(sum2);


// ! 5.sort()

// this method is used to arrange the array in asscending order or descending order.

// it will take two parameters(x,y)

// first parameter - second parameter => ascending order

// second parameter - first parameter => descending order


console.log("this is sort higherOrder array method");


let arr6=[3,1,4,2,4,2,6]

let asc=arr6.sort((x,y)=> x-y
)

console.log(asc);

let desc=arr6.sort((x,y)=>{
    return y-x
})

console.log(desc);


           // ! TASK

 let arr7=[10,20,30,40,50]

 /*let ans=arr7.filter((ele)=>{
    if(ele > 30){
        return ele 
    }
 })

 let ans1=ans.map((ele)=>{
    return ele + 100
 })

let ans2 =ans1.reduce((acc,ele)=>{
    return acc+ele
})

 console.log(ans2);
 */

 let ans=arr7.filter((ele)=> ele > 30).map((ele)=> ele +100).reduce((acc,ele)=> acc + ele)


 console.log(ans);

