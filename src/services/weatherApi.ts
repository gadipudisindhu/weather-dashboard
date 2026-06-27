import axios from "axios"
import { CurrentWeather, ForecastDay } from "../types/weather"
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = "https://api.openweathermap.org/data/2.5"
export async function fetchCurrentWeather(city: string): Promise<CurrentWeather> {
  const { data } = await axios.get(`${BASE_URL}/weather`, { params: { q: city, appid: API_KEY, units: "metric" } })
  return {
    city: data.name, country: data.sys.country,
    temp: Math.round(data.main.temp), feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity, windSpeed: data.wind.speed,
    description: data.weather[0].description, icon: data.weather[0].icon,
    sunrise: data.sys.sunrise, sunset: data.sys.sunset, visibility: data.visibility,
  }
}
export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const { data } = await axios.get(`${BASE_URL}/forecast`, { params: { q: city, appid: API_KEY, units: "metric" } })
  const dailyMap = new Map<string, any>()
  for (const item of data.list) {
    const date = item.dt_txt.split(" ")[0]
    const hour = item.dt_txt.split(" ")[1]
    if (!dailyMap.has(date) || hour === "12:00:00") dailyMap.set(date, item)
  }
  return Array.from(dailyMap.values()).slice(1, 6).map(item => ({
    date: item.dt_txt.split(" ")[0],
    tempMin: Math.round(item.main.temp_min), tempMax: Math.round(item.main.temp_max),
    description: item.weather[0].description, icon: item.weather[0].icon,
    humidity: item.main.humidity,
  }))
}
