// used your own api url 
let apiUrl = "Use your api key "
//used your own api key 
let apiKey = "use your own api key "

//get element but there id 

let temp = document.getElementById("temp")
let city = document.getElementById('city')
let humidity = document.getElementById('dh')
let wind = document.getElementById('dw')
let btn = document.getElementById('btn')
let invaild = document.getElementById('invaild')

let search = document.querySelector('.search input')
let image = document.querySelector('.weatherStatus img')
let card = document.querySelector('.card')
let weatherStatus = document.querySelector('.weatherStatus')
async function checkWeather(cityy) {
    let response = await fetch(apiUrl + cityy + `&appid=${apiKey}`)
    let data = await response.json()
   if(data.cod=="404"){
invaild.style="display:block"
   }
    temp.innerHTML = Math.round(data.main.temp) + "°C";
    city.innerHTML = data.name;
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " Km/h "
invaild.style="display:none"

    if (data.weather[0].main == "Clouds") {
        image.src = 'cloudy.svg'
    }
    else if (data.weather[0].main == "Rain") {
        image.src = 'rainy-1.svg'
    }
    else if (data.weather[0].main == "Clear") {
        image.src = 'day.svg'

    }
    else if(data.weather[0].main == "Snow"){
        image.src = 'snowy-1.svg'

    }
card.style="height:550px;transition:height 0.5s";
weatherStatus.style="display:block"

}
btn.addEventListener("click", () => {
    checkWeather(search.value)

})

//















































