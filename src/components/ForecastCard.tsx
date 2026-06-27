import { ForecastDay } from "../types/weather"
interface Props { forecast: ForecastDay[] }
function formatDate(d: string) { return new Date(d).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }) }
export default function ForecastCard({ forecast }: Props) {
  return (
    <div className="forecast-section">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.map(day => (
          <div key={day.date} className="forecast-item">
            <p className="forecast-date">{formatDate(day.date)}</p>
            <img src={`https://openweathermap.org/img/wn/${day.icon}.png`} alt={day.description} />
            <p className="forecast-desc">{day.description}</p>
            <div className="forecast-temps">
              <span className="temp-high">{day.tempMax}°</span>
              <span className="temp-low">{day.tempMin}°</span>
            </div>
            <p className="forecast-humidity">?? {day.humidity}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}
