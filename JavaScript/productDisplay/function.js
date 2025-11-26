let main=document.querySelector("main")


let getData=async()=>{
   
   try {

     let res=await fetch("https://fakestoreapi.com/products")
     let data=await res.json()
     data.map((ele)=>{

        let div=document.createElement("div")
        div.classList.add("card")
        console.log(ele);

        div.innerHTML=`
                         <img src= ${ele.image}>
                         <h3>Titlt:${ele.title}</h3>
                         <h3>Price:${ele.price}</h3>
                         <h3>Rating:${ele.rating}</h3>
                          `

        main.append(div)
        

    })
    
   } catch (error) {

    
    
   }
    
    
    

    
}
getData()