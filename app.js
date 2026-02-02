// OpenWeatherMap API configuration
// Get your free API key from: https://openweathermap.org/api
const API_KEY = 'YOUR_API_KEY_HERE';
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const errorMessage = document.getElementById('error-message');

// Weather display elements
const cityEl = document.getElementById('city');
const countryEl = document.getElementById('country');
const iconEl = document.getElementById('icon');
const descriptionEl = document.getElementById('description');
const tempEl = document.getElementById('temp');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');

// Event listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Handle search
function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key in app.js');
        return;
    }

    fetchWeather(city);
}

// Fetch weather data from API
async function fetchWeather(city) {
    try {
        hideError();
        weatherInfo.classList.add('hidden');

        const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API key.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again.');
            }
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    const { name, sys, weather, main, wind } = data;

    cityEl.textContent = name;
    countryEl.textContent = sys.country;
    iconEl.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    iconEl.alt = weather[0].description;
    descriptionEl.textContent = weather[0].description;
    tempEl.textContent = `${Math.round(main.temp)}°C`;
    feelsLikeEl.textContent = `${Math.round(main.feels_like)}°C`;
    humidityEl.textContent = `${main.humidity}%`;
    windEl.textContent = `${Math.round(wind.speed * 3.6)} km/h`;

    weatherInfo.classList.remove('hidden');
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden');
}
