const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');


searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city === '') {
    alert('Please enter a city name!');
    return;
  }
  getCoordinates(city);
});


async function getCoordinates(city) {
  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      weatherResult.innerHTML = `<p>City not found</p>`;
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];
    getWeather(latitude, longitude, name, country);
  } catch (err) {
    weatherResult.innerHTML = `<p>Error fetching city coordinates</p>`;
  }
}


async function getWeather(lat, lon, cityName, country) {
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await res.json();

    displayWeather(data.current_weather, cityName, country);
  } catch (err) {
    weatherResult.innerHTML = `<p>Error fetching weather</p>`;
  }
}


function displayWeather(weather, city, country) {
  weatherResult.innerHTML = `
    <div class="weather-card">
      <h2>${city}, ${country}</h2>
      <p>Temperature: ${weather.temperature}°C</p>
      <p>Wind Speed: ${weather.windspeed} m/s</p>
      <p>Weather Code: ${weather.weathercode}</p>
      <p>Time: ${weather.time}</p>
    </div>
  `;
}
