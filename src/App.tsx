import { useState } from "react"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import ForecastCard from "./components/ForecastCard"
import { fetchCurrentWeather, fetchForecast } from "./services/weatherApi"
import { CurrentWeather, ForecastDay } from "./types/weather"
export default function App() {
  const [weather, setWeather] = useState<CurrentWeather | null>(null)
  const [forecast, setForecast] = useState<ForecastDay[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const handleSearch = async (city: string) => {
    setLoading(true); setError("")
    try {
      const [w, f] = await Promise.all([fetchCurrentWeather(city), fetchForecast(city)])
      setWeather(w); setForecast(f)
    } catch { setError("City not found. Please check the spelling and try again."); setWeather(null); setForecast([]) }
    finally { setLoading(false) }
  }
  return (
    <div className="app"><div className="container">
      <div className="header">
        <h1>?? Weather Dashboard</h1>
        <p>Search any city to get real-time weather and a 5-day forecast</p>
      </div>
      <SearchBar onSearch={handleSearch} loading={loading} />
      {error && <div className="error-msg">{error}</div>}
      {loading && <div className="loading"><div className="spinner" /><p>Fetching weather data...</p></div>}
      {!loading && weather && <><WeatherCard weather={weather} />{forecast.length > 0 && <ForecastCard forecast={forecast} />}</>}
      {!loading && !weather && !error && <div className="empty-state"><span className="empty-icon">??</span><p>Search a city to see its weather</p></div>}
    </div></div>
  )
}
