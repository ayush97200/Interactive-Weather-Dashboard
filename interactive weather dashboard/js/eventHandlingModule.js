import { addCityWeather, clearWeatherData, allCitiesWeather } from "./weatherModule.js";
import { renderWeatherList } from "./domUpdateModule.js";
import { saveToStorage, clearStorage } from "./storageModule.js";

export function setupEvents(elements, state) {
  const {
    cityInput, tempInput, conditionInput,
    addBtn, toggleBtn, clearBtn, listEl
  } = elements;

  addBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    const temp = tempInput.value.trim();
    const condition = conditionInput.value.trim();

    if (!city) return alert("Please enter a city name.");
    if (!temp || isNaN(temp)) return alert("Please enter a valid temperature.");
    if (!condition) return alert("Please enter a valid condition.");

    addCityWeather({
      name: city,
      temp: Number(temp),
      condition
    });

    saveToStorage(allCitiesWeather);
    renderWeatherList(listEl, allCitiesWeather, state.isCelsius);

    cityInput.value = tempInput.value = conditionInput.value = "";
  });

  toggleBtn.addEventListener("click", () => {
    state.isCelsius = !state.isCelsius;
    renderWeatherList(listEl, allCitiesWeather, state.isCelsius);
  });

  clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all data?")) {
      clearWeatherData();
      clearStorage();
      renderWeatherList(listEl, allCitiesWeather, state.isCelsius);
    }
  });
}
