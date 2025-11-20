const apiKey = "1c8ca09b1a8f66c89215af7bcdb5a019"; // Replace with your OpenWeather API Key

document.getElementById("get-weather-btn").addEventListener("click", async () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            // Display user location
            document.getElementById("latitude").textContent = lat.toFixed(2);
            document.getElementById("longitude").textContent = lon.toFixed(2);

            // Fetch weather data
            const apiURL = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=hourly,daily&appid=${apiKey}&units=metric`;
            try {
                const response = await fetch(apiURL);
                const data = await response.json();

                // Populate data
                document.getElementById("timezone").textContent = data.timezone;
                document.getElementById("temp").textContent = data.current.temp;
                document.getElementById("feels_like").textContent = data.current.feels_like;
                document.getElementById("description").textContent = data.current.weather[0].description;
                document.getElementById("humidity").textContent = data.current.humidity;
                document.getElementById("pressure").textContent = data.current.pressure;
                document.getElementById("wind_speed").textContent = data.current.wind_speed;
                document.getElementById("clouds").textContent = data.current.clouds;
            } catch (error) {
                console.error("Error fetching weather data:", error);
            }
        });
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});

// Text-to-Speech Functionality
document.getElementById("speak-btn").addEventListener("click", () => {
    const description = document.getElementById("description").textContent;
    const temp = document.getElementById("temp").textContent;
    const feelsLike = document.getElementById("feels_like").textContent;

    const speech = new SpeechSynthesisUtterance(
        `The current weather is ${description}. The temperature is ${temp} degrees Celsius, and it feels like ${feelsLike} degrees Celsius.`
    );
    window.speechSynthesis.speak(speech);
});