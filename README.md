# 🌦️ Weather Web Application

## 📌 Overview
**🌐 Live Demo:** [View Application](https://gentle-churros-43e55d.netlify.app/)

This project is a simple Weather Web Application that allows users to check real-time weather information for any city. It fetches live data from the free, open-source **Open-Meteo** API and displays key details in a clean and user-friendly interface.

---

## 🚀 Features
- Search weather by city name
- Displays temperature, humidity, wind speed, and weather condition
- Real-time API data fetching
- Error handling for invalid inputs
- Responsive and clean UI
- Loading and error states

---

## 🛠️ Tech Stack
- HTML
- CSS
- JavaScript
- **Open-Meteo API** (Geocoding and Weather Data)

---

## ⚙️ Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/your-username/weather-app.git
```

2. Navigate to the project folder:
```bash
cd weather-app
```

3. Create a `.env` file based on `.env.example`:
```bash
GEOCODING_URL=https://geocoding-api.open-meteo.com/v1/search
WEATHER_URL=https://api.open-meteo.com/v1/forecast
```
*(Open-Meteo is completely free and **does not require an API key**, but using `.env` for endpoint URLs is a good architectural practice!)*

4. Open `index.html` in your browser.
*(Note: To safely load the `.env` file via JavaScript, please use a local development server like VS Code Live Server instead of opening directly with `file://`)*

---

## 📷 Output

![Weather App Prototype](img/12.png)

- Displays real-time weather data
- Clean UI with dynamic updates

---

## 📚 Learning Outcomes
- API integration using JavaScript and chained requests (Geocoding + Weather)
- Asynchronous programming (async/await)
- DOM manipulation
- Error handling in web applications
- Mapping complex API data (WMO weather codes)

---

## 📌 Future Improvements
- Add 5-day weather forecast
- Add geolocation-based weather detection
- Improve UI with animations
- Deploy using Netlify or GitHub Pages

---

## 👩‍💻 Author
Jiya Krishna
