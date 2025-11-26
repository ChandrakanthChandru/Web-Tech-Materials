
// ! 1.Second largest 


let arr = [ 3,10,4,1,7,8,5,10]

let firstMax = -Infinity
let secondMax = -Infinity

for(let i=0;i<arr.length ;i++)
{
    if(arr[i] > firstMax)
    {
        secondMax = firstMax
        firstMax = arr[i]
    }
    else if(arr[i] > secondMax && arr[i] != firstMax)
    {
        secondMax = arr[i]
    }
}

console.log("1.Find   the second largest");
console.log(arr);

console.log(secondMax) 
console.log('************************');



// ! 2.left rotate

console.log(`2.Left Rotation program`);
  let arr1=[10,20,30,40,50]

  let copy=arr1[0]

  for(let i=1; i<=arr1.length ; i++ )
  {
    arr1[i-1]=arr1[i]
  }
  arr1[arr1.length-1]=copy
  
  console.log(arr1);
  console.log('************************');


//  ! 3.right rotate

console.log(`3.Right Rotation program`);


let a=[10,20,30,40,50,60]

let n=a.length

let copy1=a[n-1]

for(let i=n-2; i>=0;i--){
    a[i+1]=a[i]
} 
a[0]=copy1


console.log(a);
console.log('************************');


// ! 4. find the array is sorted or not

console.log(`4.find the array is sorted or not`);


let arr2=[2,3,4,5,1]
let flag=true
for(let i=0 ; i<arr2.length; i++){
  if(arr2[i]>arr2[i+1]){
    flag=false
    break;
  }  
  }
  if (flag==true) {
      console.log("Array is sorted");
      
  }else{
    console.log("Array is not sorted");
    
  }

/*
let flag=true
for(let i=1;i<arr2.length;i++){
  if(arr[i-1]>arr[i]){
    flag=false
    break;
  }
}
if (flag==true) {
  console.log('sorted');
  
} else {
  console.log('not sorted');
  
}*/
console.log('************************');

// ! 5.Single Appearance


console.log(`5.Single appearance`);

let arr3=[1,2,3,3,1,4,2,10]

arr3.sort()
console.log(arr3);


for(let i=0;i<arr3.length;i++){

  if (arr3[i]!=arr3[i+1]) {
    console.log('Single Appearance:'+arr3[i]); 
  }else{
      i++
  }
}
/*
let res=0

for (let i = 0; i < arr3.length; i++)
{
  res=res^arr3[i] 
}
console.log(res);*/

// ! 6 . soretd and rotated


console.log(`6.Find Sorted and Rotated or not`);

let a1=[4,5,6,1,2,3]

let count=0
for(let i=n-1 ; i < a1.length ; i++)
{
  
  if (a1[n-1] >a1[i]) {
    console.log(a);
     count++;
  }    
}
if (a1[n-1]>a1[0])
{
  count++
}
if (count==1) {
console.log("Array is sortd and rotated");

}
      
 
// ! 7. Plaindrome

console.log(`7.Plaindrome or not`);


let isPalindrome =(arr)=>{
    
    let i = 0 ;
    let j = arr.length - 1 ;

    while(i<=j)
    {
      
        if(arr[i] != arr[j])
            return false

        i++;
        j--

    }

    return true
    
 
}


let a2 = [1,2,3,2,1]
let b1 = [1,5,6,4,1]

console.log(isPalindrome(a2)) 
console.log(isPalindrome(b1)) 


// ! 8. find the max 1


console.log(`8.Find max no fo consecutive 1's`);

let arr4=[1,1,0,0,1,0,1,1,1]
count=0
for(let i=0;i<arr4.length;i++ ){
  if (arr4[i]==1) {
    count++
   }
 else{
    count=0
  }
}
console.log(count);

// ! 9 .missing number


console.log(`9.Find the missing Number`);

let b=[1,2,3,4,6]
let n1=6
 let ans=(n*(n+1)/2)
 sum=0
 for(let i=0;i<b.length;i++){
  sum+=b[i];
 }
let ans1=ans - sum
console.log(`The missing number is ${ans1} `);



// !  10. merge and sort 


console.log(`10.Merge and Sort the array`);

let e = [ 1,3,5,7,9]
let d =[2,4,6 ]


let i = 0 
let j = 0

let c = []

while(i<e.length && j<d.length)
{
    if(e[i] < d[j])
    {
        c.push(e[i])
        i++
    }
    else{
        c.push(d[j])
        j++;
    }
}



while(i<e.length)
{
    c.push(e[i])
    i++
}


while(j< d.length)
{
    c.push(d[j])
    j++
}
console.log(c)



// ! Zero should be first



