const apiKey = "c51a469e24354341bf6135400262401";
const apiUrl = "https://api.weatherapi.com/v1/current.json?key=";

const searchBox = document.getElementById("city-name");
const searchBtn = document.getElementById("search-btn");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const cityElement = document.getElementById("city");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

async function checkWeather(city) {
    if (!city) return;

    try {
        const response = await fetch(`${apiUrl}${apiKey}&q=${city}&aqi=no`);
        
        if (response.status == 404 || response.status == 400) {
            alert("Invalid city name");
            return;
        }
            
        const data = await response.json();

        // Update DOM elements
        cityElement.innerHTML = data.location.name;
        temperature.innerHTML = Math.round(data.current.temp_c) + "°c";
        humidity.innerHTML = data.current.humidity + "%";
        windSpeed.innerHTML = data.current.wind_kph + " km/h";
        description.innerHTML = data.current.condition.text;
        
        // Update Icon
        // Ensure https protocol is used
        const iconUrl = "https:" + data.current.condition.icon;
        weatherIcon.src = iconUrl;
        
    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("An error occurred while fetching the weather data.");
    }
}

// Event Listeners
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});

// Optional: Default Load
// checkWeather("New York");
