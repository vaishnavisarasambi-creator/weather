import { GlassCard } from '../components/GlassCard';

export function ForecastWeather({ data, unit }) {
  if (!data?.forecast) return null;

  const suffix = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';
  const forecast = data.forecast;
  const dates = Object.keys(forecast).sort();

  return (
    <div className="view-forecast">
      <h2>Forecast</h2>
      <div className="forecast-grid">
        {dates.map((date) => {
          const day = forecast[date];
          const icon = day.hourly?.[0]?.weather_icons?.[0] || day.weather_icons?.[0];
          return (
            <GlassCard key={date} className="forecast-day">
              <p className="forecast-date">{date}</p>
              {icon && <img src={icon} alt="" className="forecast-icon" />}
              <p className="forecast-temps">{day.mintemp}{suffix} / {day.maxtemp}{suffix}</p>
              <p className="forecast-desc">{day.hourly?.[0]?.weather_descriptions?.[0] || '—'}</p>
              {day.astro && (
                <small>↑ {day.astro.sunrise} ↓ {day.astro.sunset}</small>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
