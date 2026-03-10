const apikey = "1647fb0e5628b19abaf5462b646ed26c"
const weatherDataele = document.querySelector(".weatherdata")
const cityname = document.querySelector(".input")
const formele = document.querySelector("form")
const imgicon = document.querySelector(".icon")
formele.addEventListener("submit", (e)=>{
    e.preventDefault()
    // console.log(cityname.value)
    const cityvalue = cityname.value
    getWeatherData(cityvalue)
})
async function getWeatherData(cityvalue){
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityvalue}&appid=${apikey}&units=metric`)
        if(!response.ok){
            throw new Error("Network issue")
        }
        const data = await response.json()
        console.log(data)
        const temp = Math.floor(data.main.temp)
        const des = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1)
        const icon = data.weather[0].icon
        const details = [
            `Feels Like: ${Math.floor(data.main.feels_like)}℃`,
            `Humidity: ${data.main.humidity}%`,
            `Wind Speed:${data.wind.speed}m/s`
        ]
        weatherDataele.querySelector(".temp").textContent = `${temp}℃`
        weatherDataele.querySelector(".haze").textContent = `${des}`
        imgicon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="">`
        weatherDataele.querySelector(".detail").innerHTML = details.map((detail)=>{
            return `<div>${detail}</div>`
        })

    }catch(err){
        alert("City not found!")

    }
    
}


// preventDefault() is default (automatic) behavior ko rok deta hai. Isse page reload nahi hota, aur aapka JavaScript code chalta rehta hai,