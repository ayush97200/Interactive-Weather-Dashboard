const STORAGE_KEY = "weatherData";

export function saveToStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}
