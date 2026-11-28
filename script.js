const API_KEY = "cb1654e3738f5e8b81e3754d8934ff75";
const CITY = "Dublin";

const weatherDiv = document.getElementById("weather");

document.getElementById("btn").addEventListener("click", getWeather);

function getWeather() {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(CITY)}&appid=${API_KEY}&units=metric`;

  weatherDiv.textContent = "Завантаження...";

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(data => {
      const temp = data.main.temp;
      const humidity = data.main.humidity;
      const wind = data.wind.speed;

      weatherDiv.innerHTML = `
        <p><b>Місто:</b> ${data.name}</p>
        <p><b>Температура:</b> ${temp} °C</p>
        <p><b>Вологість:</b> ${humidity} %</p>
        <p><b>Швидкість вітру:</b> ${wind} м/с</p>
      `;
    })
    .catch(err => {
      weatherDiv.textContent = "Помилка: " + err.message + " (перевірте API ключ)";
    });
}
