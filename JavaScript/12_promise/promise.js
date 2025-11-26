
let p = new Promise((resolve,reject)=>{
  let givingmoc = true
  if(givingmoc){
    resolve("mock given")
  }
  else{
    reject("not given mock")
  }
})


p.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
    
})

.finally(console.log("Promise is there"))
console.log(p);
