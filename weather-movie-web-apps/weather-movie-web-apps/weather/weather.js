const form = document.querySelector('#search-form');
const cityInput = document.querySelector('#city-input');
const statusEl = document.querySelector('#status');
const resultEl = document.querySelector('#weather-result');

const weatherCodes = {
  0:['Clear sky','☀️'],1:['Mainly clear','🌤️'],2:['Partly cloudy','⛅'],3:['Overcast','☁️'],
  45:['Fog','🌫️'],48:['Depositing rime fog','🌫️'],51:['Light drizzle','🌦️'],53:['Drizzle','🌦️'],55:['Dense drizzle','🌧️'],
  61:['Slight rain','🌦️'],63:['Moderate rain','🌧️'],65:['Heavy rain','🌧️'],71:['Slight snow','🌨️'],73:['Moderate snow','🌨️'],75:['Heavy snow','❄️'],
  80:['Rain showers','🌦️'],81:['Moderate rain showers','🌧️'],82:['Violent rain showers','⛈️'],95:['Thunderstorm','⛈️'],96:['Thunderstorm with hail','⛈️'],99:['Thunderstorm with hail','⛈️']
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  await loadByCity(city);
});

async function loadByCity(city) {
  setStatus('Finding city…');
  resultEl.hidden = true;
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if (!geoResponse.ok) throw new Error('Could not contact the location service.');
    const geoData = await geoResponse.json();
    const place = geoData.results?.[0];
    if (!place) throw new Error('City not found. Check the spelling and try again.');
    await loadWeather(place.latitude, place.longitude, `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}, ${place.country}`);
  } catch (error) { setStatus(error.message); }
}

async function loadWeather(latitude, longitude, placeName) {
  setStatus('Loading weather…');
  resultEl.hidden = true;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Weather service is temporarily unavailable.');
    const data = await response.json();
    const current = data.current;
    const [description, icon] = weatherCodes[current.weather_code] || ['Weather unavailable','🌡️'];
    document.querySelector('#place').textContent = placeName;
    document.querySelector('#condition').textContent = description;
    document.querySelector('#updated').textContent = `Local time: ${current.time.replace('T',' ')}`;
    document.querySelector('#weather-icon').textContent = icon;
    document.querySelector('#temperature').textContent = `${Math.round(current.temperature_2m)}°C`;
    document.querySelector('#feels').textContent = `${Math.round(current.apparent_temperature)}°C`;
    document.querySelector('#humidity').textContent = `${current.relative_humidity_2m}%`;
    document.querySelector('#wind').textContent = `${current.wind_speed_10m} km/h`;
    const forecast = document.querySelector('#forecast');
    forecast.replaceChildren();
    data.daily.time.forEach((date, index) => {
      const [label, dayIcon] = weatherCodes[data.daily.weather_code[index]] || ['Weather','🌡️'];
      const card = document.createElement('div');
      card.className = 'day';
      const dateLabel = new Date(`${date}T12:00:00`).toLocaleDateString(undefined,{weekday:'short'});
      card.innerHTML = `<span>${dateLabel}</span><b>${dayIcon}</b><strong>${Math.round(data.daily.temperature_2m_max[index])}° / ${Math.round(data.daily.temperature_2m_min[index])}°</strong><small>${label}</small>`;
      forecast.append(card);
    });
    resultEl.hidden = false;
    setStatus('');
  } catch (error) { setStatus(error.message); }
}

document.querySelector('#location-btn').addEventListener('click', () => {
  if (!navigator.geolocation) return setStatus('Geolocation is not supported by this browser.');
  setStatus('Getting your location…');
  navigator.geolocation.getCurrentPosition(
    ({coords}) => loadWeather(coords.latitude, coords.longitude, 'Your current location'),
    () => setStatus('Location permission was denied or unavailable. Search by city instead.'),
    {timeout:10000}
  );
});

function setStatus(message) { statusEl.textContent = message; }
