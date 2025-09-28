const apiKey = "4d6a484ceb8c1228ac565feb707aba39";

// Button click event
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if(city === "") {
    alert("Please enter a city name");
    return;
  }
  getWeather(city);
});

// Enter key support
document.getElementById("cityInput").addEventListener("keypress", (e) => {
  if(e.key === "Enter") {
    document.getElementById("searchBtn").click();
  }
});

function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(response => {
      if(!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      console.log(data);

      const temp = data.main.temp;
      const desc = data.weather[0].description;
      const iconCode = data.weather[0].icon;
      const humidity = data.main.humidity;
      const cityName = data.name;
      const country = data.sys.country;

      document.getElementById("location").textContent = `${cityName}, ${country}`;
      document.getElementById("description").textContent = desc;
      document.getElementById("temperature").textContent = `🌡️ Temp: ${temp} °C`;
      document.getElementById("humidity").textContent = `💧 Humidity: ${humidity}%`;
      document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    })
    .catch(error => {
      alert(error.message);
    });
}
