const apiKey = '6859417d86c4ebd0ccabab4686ce1008'; // Replace with your OpenWeatherMap API key
const resultDiv = document.getElementById('weatherResult');

// 🌍 1. Get Weather by City Name
async function getWeatherByCity() {
  const city = document.getElementById('cityInput').value.trim();

  if (city === '') {
    resultDiv.innerHTML = '❗ Please enter a city name.';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  await fetchAndDisplayWeather(url);
}

// 📍 2. Get Weather by Current Location
async function getWeatherByLocation() {
  if (!navigator.geolocation) {
    resultDiv.innerHTML = '❌ Geolocation not supported by browser.';
    return;
  }

  resultDiv.innerHTML = '⏳ Getting your location...';

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    await fetchAndDisplayWeather(url);
  }, (error) => {
    resultDiv.innerHTML = `❌ Location access denied: ${error.message}`;
  });
}

// 🧠 3. Common Function to Fetch and Display Weather
async function fetchAndDisplayWeather(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (response.ok && data.main) {
      const { name } = data;
      const { temp, humidity } = data.main;
      const { description, icon } = data.weather[0];

      resultDiv.innerHTML = `
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather Icon">
        <p><strong>${description.toUpperCase()}</strong></p>
        <p>🌡️ Temperature: ${temp}°C</p>
        <p>💧 Humidity: ${humidity}%</p>
      `;
    } else {
      resultDiv.innerHTML = `❌ ${data.message || "Weather data not available."}`;
    }
  } catch (error) {
    resultDiv.innerHTML = `❌ Error fetching weather data: ${error.message}`;
  }
}
