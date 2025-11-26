
// ! how tto declare a string

 let str1="String 1"
 let str2='String 2'
 let str3=`String 3`

console.log(str1);
console.log(str2);
console.log(str3);


 console.log(typeof str1);
 console.log(typeof str2);
     
     
//  ! How to know the length of the string

//    !) length 
// its the property of String data type
   console.log(str1.length)

// ! 1) toUpperCase()

// thi method is used to convert any string into uppercase and it will return one new string

let myName=`Chandrakanth`
let upper=myName.toUpperCase()

console.log(upper)
console.log(myName);

// !  2) toLowerCase()

// this method is used to convert any given string into lower and it will return one new string

let loc=`CHENNAi`
let lower=loc.toLowerCase()

console.log(loc);
console.log(lower);
console.log(loc.toLowerCase())


// ! 3) indexOf()

// it is used to know the index of the given character from the string
//  it will take the first occurance of the given character
// if the character is not present it will givw -1

console.log(loc.indexOf(`N`));
console.log(upper.indexOf(`T`));

// ! 4) lastIndex()

// this method will give the last occurance index number of the given character from the string

console.log(loc.lastIndexOf(`N`));


//  ! 5)charAt()

//it is used to konw the character present in the given index

console.log(upper.charAt(3));

// ! 6) includes()

// this method is used to know the given string is present or not , if the string is present it returns true else false

let msg=`hello i am fine`
console.log(msg.includes(`hello`));


// ! 7) trim()



//  it is used to remove whitespaces from both the sides of the string and it will return new string.

let mname="  infinix  "

console.log(mname);
console.log(mname.length);

let mn2=mname.trim()

console.log(mn2);
console.log(mn2.length);

// trimStart()
// trimEnd() are available  


// ! 8) split()

// this method is used to convert a given string into array

let wish=`happy birthday to me`

let arr=wish.split()  // here only one element will be present
console.log(wish.split("")); // character array
console.log(wish.split(" ")); // split every word

console.log(arr);


// ! 9) replace()

// it is used to replace one string with another string
//  it will replace only first occurance of the given string


let today=`tomorrow is my birthday`

let original=today.replace(`tomorrow`,`sorry today`)

console.log(today);

console.log(original);


// !  10)  replaceAll()

// it will replace all the occurance of the given string

let str4=`chennai`

console.log(str4.replaceAll('n','N'));


// !  11) concat()

let str5=`i am going`
let add='vadapalani'

let str6=str5.concat(" ",add ,' for my class')
 
console.log(str6);


//  ! 12) slice()

// it is used to extract one string from another strig
// it will take two parameters(Start index, End index)
// it will not include the end index value

// it will accept negative indexes

let str7='hi i am google'

console.log(str7.slice(7,14));

console.log(str7.slice(3));
console.log(str7.slice(-3,-1)); // forward iteration is possible

console.log(str7.slice(-1,-6)); // reverse iteration is not possible


// ! 13) substring()

// it is used to extract one string from another strig
// it will take two parameters(Start index, End index)
// it will not innclude end index

let str8="welcome back to game"

console.log(str8.substring(9));

console.log(str8.substring(9,15));
console.log(str8.substring(-3));
console.log(str8.substring(-4,-1)); // no output

// console.log(str8.substring(-1,-9)); negative values are not appllicable


// !  String Interpolation

let num1=20
let num2=30

let Add = num1 + num2
 
// addtion of 10 and 20 is 30

console.log(`the addition of ${num1} and ${num2} is ${Add}`)

console.log(`the substarction of ${num1} and ${num2} is ${20-30}`);
