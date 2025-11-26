
let str=`Hi I Am java Script`
let str1=`   hi  helo     `

console.log(str);

console.log(str.toLowerCase()) // 1

console.log(str.toUpperCase());// 2

console.log(str.indexOf(`H`));// 3

console.log(str.lastIndexOf(`a`));// 4

console.log(str.charAt(9));// 5

console.log(str.includes(`Script`)); // 6


console.log(str1); // before trim
console.log(str1.trim());//  7  after trim


console.log(str.split(" "));// 8

console.log(str1.replace(`h`,`H`)); //9


console.log(str1.replaceAll(`h`,`H`)) //10

console.log(str1.concat(`Bye`)); // 11

console.log(str.slice(-4,-1));  // 12

console.log(str.substring(6,1)); // 13   

console.log(str.length);
console.log(typeof(str1));













