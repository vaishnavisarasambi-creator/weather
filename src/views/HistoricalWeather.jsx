import { GlassCard } from '../components/GlassCard';

export function HistoricalWeather({ data, unit }) {
  if (!data?.historical) return null;

  const suffix = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';
  const historical = data.historical;
  const dates = Object.keys(historical).sort();

  return (
    <div className="view-historical">
      <h2>Historical Weather</h2>
      <div className="historical-grid">
        {dates.map((date) => {
          const day = historical[date];
          return (
            <GlassCard key={date} className="historical-day">
              <p className="historical-date">{date}</p>
              <p className="historical-temps">Avg: {day.avgtemp}{suffix}</p>
              <p className="historical-range">Min: {day.mintemp}{suffix} / Max: {day.maxtemp}{suffix}</p>
              {day.sunhour != null && <p>Sun hours: {day.sunhour}h</p>}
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
