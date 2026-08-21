function showWeather() {

    let city = document.getElementById("cityInput").value;

    if (city === "") {

        alert("Please enter a city name!");

        return;
    }

    document.getElementById("cityName").innerText = city;

    /*
        Simple demonstration weather data.

        You can change these values
        whenever you want.
    */

    document.getElementById("temperature").innerText = "28°C";

    document.getElementById("description").innerText = "Sunny";

    document.getElementById("humidity").innerText = "65%";

    document.getElementById("wind").innerText = "12 km/h";

    document.getElementById("weatherIcon").innerText = "☀️";
}