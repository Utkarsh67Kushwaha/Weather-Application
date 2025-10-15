// Weather Forecast Application
// Global variables
let currentUnit = "celsius"
let currentWeatherData = null
const API_KEY = "a05d7ca9a62cf4e49eb80dbd6b6ff9d4"
 // Replace with your actual API key

// DOM Elements
const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")
const currentLocationBtn = document.getElementById("currentLocationBtn")
const currentWeather = document.getElementById("currentWeather")
const forecastSection = document.getElementById("forecastSection")
const loading = document.getElementById("loading")
const errorModal = document.getElementById("errorModal")
const alertModal = document.getElementById("alertModal")
const tempToggle = document.getElementById("tempToggle")
const recentCitiesDropdown = document.getElementById("recentCitiesDropdown")
const recentCitiesList = document.getElementById("recentCitiesList")

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

function initializeApp() {
  // Add event listeners
  searchBtn.addEventListener("click", handleCitySearch)
  currentLocationBtn.addEventListener("click", handleCurrentLocation)
  cityInput.addEventListener("keypress", handleEnterKey)
  cityInput.addEventListener("focus", showRecentCities)
  cityInput.addEventListener("blur", hideRecentCitiesDelayed)
  tempToggle.addEventListener("click", toggleTemperatureUnit)

  // Load recent cities
  loadRecentCities()

  // Set current date
  updateCurrentDate()
}

function handleEnterKey(event) {
  if (event.key === "Enter") {
    handleCitySearch()
  }
}

function handleCitySearch() {
  const city = cityInput.value.trim()
  if (!city) {
    showError("Please enter a city name")
    return
  }

  if (!isValidCityName(city)) {
    showError("Please enter a valid city name (letters and spaces only)")
    return
  }

  fetchWeatherByCity(city)
}

function handleCurrentLocation() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by this browser")
    return
  }

  showLoading()
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords
      fetchWeatherByCoordinates(latitude, longitude)
    },
    (error) => {
      hideLoading()
      let errorMessage = "Unable to get your location. "
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage += "Location access denied by user."
          break
        case error.POSITION_UNAVAILABLE:
          errorMessage += "Location information unavailable."
          break
        case error.TIMEOUT:
          errorMessage += "Location request timed out."
          break
        default:
          errorMessage += "An unknown error occurred."
          break
      }
      showError(errorMessage)
    },
  )
}

async function fetchWeatherByCity(city) {
  showLoading()
  try {
    // Current weather
    const currentResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    )

    if (!currentResponse.ok) {
      throw new Error(currentResponse.status === 404 ? "City not found" : "Failed to fetch weather data")
    }

    const currentData = await currentResponse.json()

    // 5-day forecast
    const forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
    )

    if (!forecastResponse.ok) {
      throw new Error("Failed to fetch forecast data")
    }

    const forecastData = await forecastResponse.json()

    // Save to recent cities
    saveRecentCity(city)

    // Display weather data
    displayCurrentWeather(currentData)
    displayForecast(forecastData)

    hideLoading()
  } catch (error) {
    hideLoading()
    showError(error.message)
  }
}

async function fetchWeatherByCoordinates(lat, lon) {
  try {
    // Current weather
    const currentResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    )

    if (!currentResponse.ok) {
      throw new Error("Failed to fetch weather data for your location")
    }

    const currentData = await currentResponse.json()

    // 5-day forecast
    const forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    )

    if (!forecastResponse.ok) {
      throw new Error("Failed to fetch forecast data")
    }

    const forecastData = await forecastResponse.json()

    // Save to recent cities
    saveRecentCity(currentData.name)

    // Display weather data
    displayCurrentWeather(currentData)
    displayForecast(forecastData)

    hideLoading()
  } catch (error) {
    hideLoading()
    showError(error.message)
  }
}

function displayCurrentWeather(data) {
  currentWeatherData = data

  // Update DOM elements
  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`
  document.getElementById("temperature").textContent = Math.round(data.main.temp)
  document.getElementById("weatherDescription").textContent = data.weather[0].description
  document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°`
  document.getElementById("humidity").textContent = `${data.main.humidity}%`
  document.getElementById("windSpeed").textContent = `${data.wind.speed} m/s`
  document.getElementById("pressure").textContent = `${data.main.pressure} hPa`

  // Update weather icon
  const iconCode = data.weather[0].icon
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`

  // Update background based on weather condition
  updateWeatherBackground(data.weather[0].main.toLowerCase())

  // Check for extreme temperature alert
  checkTemperatureAlert(data.main.temp)

  // Show current weather section
  currentWeather.classList.remove("hidden")

  // Clear search input
  cityInput.value = ""
}

function displayForecast(data) {
  const forecastContainer = document.getElementById("forecastContainer")
  forecastContainer.innerHTML = ""

  // Get daily forecasts (one per day for 5 days)
  const dailyForecasts = getDailyForecasts(data.list)

  dailyForecasts.forEach((forecast) => {
    const forecastCard = createForecastCard(forecast)
    forecastContainer.appendChild(forecastCard)
  })

  forecastSection.classList.remove("hidden")
}

function getDailyForecasts(forecastList) {
  const dailyForecasts = []
  const processedDates = new Set()

  forecastList.forEach((forecast) => {
    const date = new Date(forecast.dt * 1000).toDateString()
    if (!processedDates.has(date) && dailyForecasts.length < 5) {
      dailyForecasts.push(forecast)
      processedDates.add(date)
    }
  })

  return dailyForecasts
}

function createForecastCard(forecast) {
  const card = document.createElement("div")
  card.className = "bg-white/10 backdrop-blur-md rounded-lg p-4 text-center hover-scale"

  const date = new Date(forecast.dt * 1000)
  const dayName = date.toLocaleDateString("en-US", { weekday: "short" })
  const dayDate = date.toLocaleDateString("en-US", { month: "short", day: "numeric" })

  card.innerHTML = `
        <div class="text-white/80 text-sm mb-2">${dayName}</div>
        <div class="text-white text-xs mb-3">${dayDate}</div>
        <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" 
             alt="Weather Icon" class="w-12 h-12 mx-auto mb-3">
        <div class="text-white font-semibold text-lg mb-2">${Math.round(forecast.main.temp)}°</div>
        <div class="text-white/70 text-xs capitalize mb-3">${forecast.weather[0].description}</div>
        <div class="grid grid-cols-3 gap-2 text-xs">
            <div class="text-center">
                <i class="fas fa-tint text-blue-300 mb-1"></i>
                <div class="text-white/70">${forecast.main.humidity}%</div>
            </div>
            <div class="text-center">
                <i class="fas fa-wind text-gray-300 mb-1"></i>
                <div class="text-white/70">${forecast.wind.speed}m/s</div>
            </div>
            <div class="text-center">
                <i class="fas fa-thermometer-half text-red-300 mb-1"></i>
                <div class="text-white/70">${forecast.main.pressure}hPa</div>
            </div>
        </div>
    `

  return card
}

function updateWeatherBackground(weatherCondition) {
  const body = document.getElementById("body")

  // Remove existing weather classes
  body.className = body.className.replace(/weather-\w+/g, "")

  // Add new weather class based on condition
  switch (weatherCondition) {
    case "clear":
      body.classList.add("weather-clear")
      break
    case "clouds":
      body.classList.add("weather-clouds")
      break
    case "rain":
    case "drizzle":
      body.classList.add("weather-rain")
      break
    case "snow":
      body.classList.add("weather-snow")
      break
    case "thunderstorm":
      body.classList.add("weather-thunderstorm")
      break
    case "mist":
    case "fog":
    case "haze":
      body.classList.add("weather-mist")
      break
    default:
      body.classList.add("weather-clear")
  }
}

function toggleTemperatureUnit() {
  if (!currentWeatherData) return

  currentUnit = currentUnit === "celsius" ? "fahrenheit" : "celsius"

  const tempElement = document.getElementById("temperature")
  const feelsLikeElement = document.getElementById("feelsLike")
  const toggleButton = document.getElementById("tempToggle")

  if (currentUnit === "fahrenheit") {
    const tempF = Math.round((currentWeatherData.main.temp * 9) / 5 + 32)
    const feelsLikeF = Math.round((currentWeatherData.main.feels_like * 9) / 5 + 32)

    tempElement.textContent = tempF
    feelsLikeElement.textContent = `${feelsLikeF}°`
    toggleButton.textContent = "°F"
  } else {
    tempElement.textContent = Math.round(currentWeatherData.main.temp)
    feelsLikeElement.textContent = `${Math.round(currentWeatherData.main.feels_like)}°`
    toggleButton.textContent = "°C"
  }
}

function checkTemperatureAlert(temperature) {
  if (temperature > 40) {
    showAlert(
      `Extreme Heat Warning! Temperature is ${Math.round(temperature)}°C. Please stay hydrated and avoid prolonged sun exposure.`,
    )
  } else if (temperature < -10) {
    showAlert(
      `Extreme Cold Warning! Temperature is ${Math.round(temperature)}°C. Please dress warmly and limit outdoor exposure.`,
    )
  }
}

// Recent Cities Management
function saveRecentCity(city) {
  let recentCities = JSON.parse(localStorage.getItem("recentCities") || "[]")

  // Remove city if it already exists
  recentCities = recentCities.filter((c) => c.toLowerCase() !== city.toLowerCase())

  // Add city to the beginning
  recentCities.unshift(city)

  // Keep only last 5 cities
  recentCities = recentCities.slice(0, 5)

  localStorage.setItem("recentCities", JSON.stringify(recentCities))
  loadRecentCities()
}

function loadRecentCities() {
  const recentCities = JSON.parse(localStorage.getItem("recentCities") || "[]")
  recentCitiesList.innerHTML = ""

  recentCities.forEach((city) => {
    const cityElement = document.createElement("div")
    cityElement.className = "px-2 py-1 hover:bg-gray-100 cursor-pointer rounded text-sm"
    cityElement.textContent = city
    cityElement.addEventListener("click", () => {
      cityInput.value = city
      hideRecentCities()
      handleCitySearch()
    })
    recentCitiesList.appendChild(cityElement)
  })
}

function showRecentCities() {
  const recentCities = JSON.parse(localStorage.getItem("recentCities") || "[]")
  if (recentCities.length > 0) {
    recentCitiesDropdown.classList.remove("hidden")
  }
}

function hideRecentCities() {
  recentCitiesDropdown.classList.add("hidden")
}

function hideRecentCitiesDelayed() {
  setTimeout(hideRecentCities, 200)
}

// Utility Functions
function isValidCityName(city) {
  const cityRegex = /^[a-zA-Z\s\-']+$/
  return cityRegex.test(city) && city.length >= 2 && city.length <= 50
}

function updateCurrentDate() {
  const now = new Date()
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }
  document.getElementById("currentDate").textContent = now.toLocaleDateString("en-US", options)
}

// Loading and Error Handling
function showLoading() {
  loading.classList.remove("hidden")
}

function hideLoading() {
  loading.classList.add("hidden")
}

function showError(message) {
  document.getElementById("errorMessage").textContent = message
  errorModal.classList.remove("hidden")
}

function closeErrorModal() {
  errorModal.classList.add("hidden")
}

function showAlert(message) {
  document.getElementById("alertMessage").textContent = message
  alertModal.classList.remove("hidden")
}

function closeAlertModal() {
  alertModal.classList.add("hidden")
}

// API Key validation
function validateApiKey() {
  if (API_KEY === "your_openweathermap_api_key_here") {
    showError(
      "Please replace the API_KEY variable in script.js with your actual OpenWeatherMap API key. You can get one free at openweathermap.org/api",
    )
    return false
  }
  return true
}

// Override fetch functions to validate API key first
const originalFetchWeatherByCity = fetchWeatherByCity
const originalFetchWeatherByCoordinates = fetchWeatherByCoordinates

fetchWeatherByCity = function (city) {
  if (!validateApiKey()) return
  return originalFetchWeatherByCity.call(this, city)
}

fetchWeatherByCoordinates = function (lat, lon) {
  if (!validateApiKey()) return
  return originalFetchWeatherByCoordinates.call(this, lat, lon)
}
