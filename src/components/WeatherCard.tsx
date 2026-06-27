import { CurrentWeather } from "../types/weather"
interface Props { weather: CurrentWeather }
function formatTime(unix: number) { return new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
export default function WeatherCard({ weather }: Props) {
  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <div>
          <h1 className="city-name">{weather.city}, {weather.country}</h1>
          <p className="description">{weather.description}</p>
        </div>
        <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt={weather.description} className="weather-icon" />
      </div>
      <div className="temp-display">
        <span className="temp-main">{weather.temp}°C</span>
        <span className="feels-like">Feels like {weather.feelsLike}°C</span>
      </div>
      <div className="weather-details-grid">
        {[["Humidity", `${weather.humidity}%`], ["Wind", `${weather.windSpeed} m/s`],
          ["Visibility", `${(weather.visibility/1000).toFixed(1)} km`],
          ["Sunrise", formatTime(weather.sunrise)], ["Sunset", formatTime(weather.sunset)]
        ].map(([label, value]) => (
          <div key={label} className="detail-item">
            <span className="detail-label">{label}</span>
            <span className="detail-value">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
