const locationelement = document.querySelector('#city-input')
const searchbuttonelement = document.querySelector('#search-btn')
const result = document.querySelector('.result')

const cityname = document.querySelector('.location');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.humidity');
const wind_speed = document.querySelector('.wind_speed');


const getweather = async (city) => {
    try {
        
         const api_key = "832261cfd29b3187c565e5aa6a2721ca";
         const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${api_key}&units=metric`;

         const response = await fetch(url);

        const data = await response.json();
        console.log(data) ;

         if (!response.ok) {
            cityname.innerHTML = data.message;
            temperature.innerHTML = "";
            description.innerHTML = "";
            humidity.innerHTML = "";
            wind_speed.innerHTML = "";
            return;
        }

        cityname.innerHTML = `Location: ${data.name}`;
        temperature.innerHTML = `Temperature: ${data.main.temp}°C`;
        description.innerHTML = `Weather: ${data.weather[0].description}`;
        humidity.innerHTML = `Humidity: ${data.main.humidity}%`;
        wind_speed.innerHTML = `Wind Speed: ${data.wind.speed} m/s`;

    } catch (error) {
        result.innerHTML = "Unable to fetch weather data";
        console.log(error);
    }


}

searchbuttonelement.addEventListener('click', () => {

    const city = locationelement.value.trim() ;

    if (city === "") {
    cityname.innerHTML = "Please enter a city name";
    return;
}
    getweather(city)
})