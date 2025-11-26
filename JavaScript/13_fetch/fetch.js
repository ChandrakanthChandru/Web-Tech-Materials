
let fetchedData=fetch("https://fakestoreapi.com/products")
console.log(fetchedData);

fetchedData
.then((data)=>{
    console.log(data);

//   ! coverting  in to json data
    let jsondata=data.json()

    // console.log(jsondata);
    jsondata.then((data)=>{
        console.log(data);
    }).catch((err)=>{
        console.log(err);
        
    })
    
})
