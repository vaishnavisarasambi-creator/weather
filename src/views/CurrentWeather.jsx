import { GlassCard } from '../components/GlassCard';

export function CurrentWeather({ data, unit }) {
  if (!data?.current) return null;

  const { current, location } = data;
  const suffix = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';

  return (
    <div className="view-current">
      <GlassCard>
        <div className="current-hero">
          <div className="current-main">
            <h1>{current.temperature}{suffix}</h1>
            <p className="feels-like">Feels like {current.feelslike}{suffix}</p>
            <p className="weather-desc">{current.weather_descriptions?.[0]}</p>
          </div>
          {current.weather_icons?.[0] && (
            <img src={current.weather_icons[0]} alt="" className="weather-icon-large" />
          )}
        </div>
        <p className="location-name">{location?.name}, {location?.country}</p>
      </GlassCard>

      <div className="current-grid">
        <GlassCard>
          <span className="stat-label">Wind</span>
          <span className="stat-value">{current.wind_speed} km/h {current.wind_dir}</span>
        </GlassCard>
        <GlassCard>
          <span className="stat-label">Humidity</span>
          <span className="stat-value">{current.humidity}%</span>
        </GlassCard>
        <GlassCard>
          <span className="stat-label">Pressure</span>
          <span className="stat-value">{current.pressure} mb</span>
        </GlassCard>
        <GlassCard>
          <span className="stat-label">UV Index</span>
          <span className="stat-value">{current.uv_index}</span>
        </GlassCard>
        <GlassCard>
          <span className="stat-label">Visibility</span>
          <span className="stat-value">{current.visibility} km</span>
        </GlassCard>
        <GlassCard>
          <span className="stat-label">Cloud cover</span>
          <span className="stat-value">{current.cloudcover}%</span>
        </GlassCard>
      </div>

      {current.astro && (
        <GlassCard>
          <h3>Sun & Moon</h3>
          <div className="astro-grid">
            <span>Sunrise: {current.astro.sunrise}</span>
            <span>Sunset: {current.astro.sunset}</span>
            <span>Moon: {current.astro.moon_phase}</span>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
