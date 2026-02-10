import { allCitiesWeather } from "./weatherModule.js";
import { loadFromStorage } from "./storageModule.js";
import { renderWeatherList } from "./domUpdateModule.js";
import { setupEvents } from "./eventHandlingModule.js";

const elements = {
  cityInput: document.getElementById("cityInput"),
  tempInput: document.getElementById("tempInput"),
  conditionInput: document.getElementById("conditionInput"),
  addBtn: document.getElementById("addCityBtn"),
  toggleBtn: document.getElementById("toggleUnitBtn"),
  clearBtn: document.getElementById("clearAllBtn"),
  listEl: document.getElementById("weatherList")
};

const state = {
  isCelsius: true
};

// Load saved data
const savedData = loadFromStorage();
savedData.forEach(item => allCitiesWeather.push(item));

// Initial render
renderWeatherList(elements.listEl, allCitiesWeather, state.isCelsius);

// Setup events
setupEvents(elements, state);
