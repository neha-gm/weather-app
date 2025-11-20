async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "https://api.openweathermap.org/data/2.5/weather?q=" 
                  + city + "&appid=1fd6900b7f6b5fcef75793c652d64650&units=metric";

    const response = await fetch(apiKey);
    const data = await response.json();

    if (data.cod === "404") {
        document.getElementById("result").innerHTML = "City not found!";
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Weather: ${data.weather[0].main}</p>
        <p>Humidity: ${data.main.humidity}%</p>
    `;
}
