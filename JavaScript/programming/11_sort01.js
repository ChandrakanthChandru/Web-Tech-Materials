let a=[1,0,1,0,1,1,0,0,0]

let i=0
let j=0

while(j<a.length){
    if(a[j]==1){
        j++
    }
    else{
        let t=a[j]
        a[j]=a[i]
        a[i]=t
        i++
        j++
    }

}
console.log(a);


// let a=[1,2,0,0,3,5,0,3,0,2,0]

// let i=0
// let j=0

// while(j<a.length)
// {
//     if(a[j]!=3)
//     {
//         j++
//     }
//     else{
//         let t=a[j]
//         a[j]=a[i]
//         a[i]=t
//         i++
//         j++
//     }
// }
// console.log(a);

















