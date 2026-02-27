import { GlassCard } from '../components/GlassCard';

const StatCard = ({ label, value, icon }) => (
  <GlassCard>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{ 
        width: '40px', 
        height: '40px', 
        borderRadius: '10px', 
        background: 'rgba(99, 102, 241, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--accent)'
      }}>
        {icon}
      </div>
      <div>
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  </GlassCard>
);

export function CurrentWeather({ data, unit }) {
  if (!data?.current) return null;

  const { current, location } = data;
  const suffix = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';

  const windIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
    </svg>
  );

  const humidityIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>
  );

  const pressureIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20v-8m0 0V4m0 8l4-4m-4 4l-4-4"/>
    </svg>
  );

  const uvIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  );

  const visibilityIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );

  const cloudIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  );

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
        <StatCard label="Wind" value={`${current.wind_speed} km/h ${current.wind_dir}`} icon={windIcon} />
        <StatCard label="Humidity" value={`${current.humidity}%`} icon={humidityIcon} />
        <StatCard label="Pressure" value={`${current.pressure} mb`} icon={pressureIcon} />
        <StatCard label="UV Index" value={current.uv_index} icon={uvIcon} />
        <StatCard label="Visibility" value={`${current.visibility} km`} icon={visibilityIcon} />
        <StatCard label="Cloud Cover" value={`${current.cloudcover}%`} icon={cloudIcon} />
      </div>

      {current.astro && (
        <GlassCard>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>Sun & Moon</h3>
          <div className="astro-grid">
            <span>Sunrise: {current.astro.sunrise}</span>
            <span>Sunset: {current.astro.sunset}</span>
            <span>Moon Phase: {current.astro.moon_phase}</span>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
