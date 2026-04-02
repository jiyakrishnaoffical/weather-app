// Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const loadingState = document.getElementById('loading');
const errorState = document.getElementById('error');
const setupWarning = document.getElementById('setup-warning');
const errorMessage = document.getElementById('error-message');

// Weather Info Elements
const cityNameDisplay = document.getElementById('city-name');
const temperatureDisplay = document.getElementById('temperature');
const weatherConditionDisplay = document.getElementById('weather-condition');
const weatherIcon = document.getElementById('weather-icon');
const humidityDisplay = document.getElementById('humidity');
const windSpeedDisplay = document.getElementById('wind-speed');

let envConfig = {};

/**
 * Load environment variables from .env file
 */
async function loadEnvVariables() {
    try {
        const response = await fetch('.env');
        
        if (!response.ok) {
            throw new Error('Could not read .env file. Ensure you are running on a local server.');
        }
        
        const text = await response.text();
        
        text.split('\n').forEach(line => {
            if (line.trim() && !line.trim().startsWith('#')) {
                const [key, value] = line.split('=');
                if (key && value) {
                    envConfig[key.trim()] = value.trim().replace(/^['"]|['"]$/g, '');
                }
            }
        });

    } catch (error) {
        console.error("Environment loading error:", error);
        if (window.location.protocol === 'file:') {
            showState(setupWarning);
        }
    }
}

/**
 * Open-Meteo uses WMO Weather interpretation codes.
 * This helper maps the WMO code to a description and generic icon.
 */
function getWeatherInterpretation(code) {
    const codes = {
        0: { desc: 'Clear sky', icon: '01d' },
        1: { desc: 'Mainly clear', icon: '02d' },
        2: { desc: 'Partly cloudy', icon: '03d' },
        3: { desc: 'Overcast', icon: '04d' },
        45: { desc: 'Fog', icon: '50d' },
        48: { desc: 'Depositing rime fog', icon: '50d' },
        51: { desc: 'Light drizzle', icon: '09d' },
        53: { desc: 'Moderate drizzle', icon: '09d' },
        55: { desc: 'Dense drizzle', icon: '09d' },
        56: { desc: 'Light freezing drizzle', icon: '09d' },
        57: { desc: 'Dense freezing drizzle', icon: '09d' },
        61: { desc: 'Slight rain', icon: '10d' },
        63: { desc: 'Moderate rain', icon: '10d' },
        65: { desc: 'Heavy rain', icon: '10d' },
        66: { desc: 'Light freezing rain', icon: '13d' },
        67: { desc: 'Heavy freezing rain', icon: '13d' },
        71: { desc: 'Slight snow fall', icon: '13d' },
        73: { desc: 'Moderate snow fall', icon: '13d' },
        75: { desc: 'Heavy snow fall', icon: '13d' },
        77: { desc: 'Snow grains', icon: '13d' },
        80: { desc: 'Slight rain showers', icon: '09d' },
        81: { desc: 'Moderate rain showers', icon: '09d' },
        82: { desc: 'Violent rain showers', icon: '09d' },
        85: { desc: 'Slight snow showers', icon: '13d' },
        86: { desc: 'Heavy snow showers', icon: '13d' },
        95: { desc: 'Thunderstorm', icon: '11d' },
        96: { desc: 'Thunderstorm with light hail', icon: '11d' },
        99: { desc: 'Thunderstorm with heavy hail', icon: '11d' }
    };
    return codes[code] || { desc: 'Unknown', icon: '03d' };
}

/**
 * Fetch weather data from Open-Meteo using async/await
 */
async function getWeatherData(city) {
    showState(loadingState);

    const GEO_API_URL = envConfig['GEOCODING_URL'] || 'https://geocoding-api.open-meteo.com/v1/search';
    const WEATHER_API_URL = envConfig['WEATHER_URL'] || 'https://api.open-meteo.com/v1/forecast';

    try {
        // Step 1: Get coordinates for the city (Geocoding)
        const geoResponse = await fetch(`${GEO_API_URL}?name=${city}&count=1&language=en&format=json`);
        
        if (!geoResponse.ok) {
            throw new Error("Failed to find city coordinates.");
        }

        const geoData = await geoResponse.json();
        
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please check the spelling.");
        }

        const location = geoData.results[0];

        // Step 2: Fetch weather using coordinates
        const weatherResponse = await fetch(
            `${WEATHER_API_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();
        updateWeatherUI(location, weatherData.current);

    } catch (error) {
        showError(error.message);
    }
}

/**
 * Update the UI with weather data
 */
function updateWeatherUI(location, currentData) {
    const interpretation = getWeatherInterpretation(currentData.weather_code);

    // Update text content
    cityNameDisplay.textContent = `${location.name}, ${location.country_code || '--'}`;
    temperatureDisplay.textContent = Math.round(currentData.temperature_2m);
    weatherConditionDisplay.textContent = interpretation.desc;
    humidityDisplay.textContent = `${currentData.relative_humidity_2m}%`;
    windSpeedDisplay.textContent = `${Math.round(currentData.wind_speed_10m)} km/h`;

    // Update Weather Icon (borrowing visual representation style for simplicity)
    weatherIcon.src = `https://openweathermap.org/img/wn/${interpretation.icon}@4x.png`;

    // Show weather info
    showState(weatherInfo);
}

/**
 * Helper function to manage UI visibility
 */
function showState(elementToShow) {
    weatherInfo.classList.add('hidden');
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    setupWarning.classList.add('hidden');

    if (elementToShow) {
        elementToShow.classList.remove('hidden');
    }
}

/**
 * Show error message in UI
 */
function showError(message) {
    showState(errorState);
    errorMessage.textContent = message;
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});

// Initialize on load
document.addEventListener('DOMContentLoaded', async () => {
    await loadEnvVariables();
    getWeatherData('London'); 
});
