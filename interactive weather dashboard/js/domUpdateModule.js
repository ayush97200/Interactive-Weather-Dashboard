import { celsiusToFahrenheit, fahrenheitToCelsius } from "./conversionModule.js";

export function renderWeatherList(listEl, data, isCelsius) {
  listEl.innerHTML = "";

  data.forEach(city => {
    const li = document.createElement("li");

    const temp = isCelsius
      ? `${city.temp}°C`
      : `${celsiusToFahrenheit(city.temp)}°F`;

    li.textContent = `${city.name} | ${temp} | ${city.condition}`;
    listEl.appendChild(li);
  });
}
