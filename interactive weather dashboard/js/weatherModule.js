export let allCitiesWeather = [];

export function addCityWeather(cityObj) {
  allCitiesWeather.push(cityObj);
}

export function clearWeatherData() {
  allCitiesWeather.length = 0;
}
