let getdata= async (city)=>{
    let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=46bd41d7f5bec9cb810e5e94577cecb4&units=metric`)

    let data = await res.json()


    let cityname=document.querySelector(".location")
    cityname.innerText=data.name

    let temp=document.querySelector(".temp")
    temp.innerText=data.main.temp

    let lat=document.querySelector(".lat")
    lat.innerText=data.coord.lat


    console.log(data)   

}

let search=document.querySelector("button")

search.addEventListener("click",()=>{
    let cityname=document.querySelector("input").value
    
    getdata(cityname)
})

console.log(getdata('chennai'));
