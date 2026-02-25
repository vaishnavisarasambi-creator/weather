import { GlassCard } from '../components/GlassCard';

export function MarineWeather({ data, unit }) {
  if (!data?.forecast || !Array.isArray(data.forecast)) return null;

  const suffix = unit === 'f' ? '°F' : unit === 's' ? 'K' : '°C';
  const forecast = data.forecast;

  return (
    <div className="view-marine">
      <h2>Marine Forecast</h2>
      <div className="marine-grid">
        {forecast.slice(0, 7).map((day) => (
          <GlassCard key={day.date} className="marine-day">
            <p className="marine-date">{day.date}</p>
            <p className="marine-temps">Air: {day.mintemp}–{day.maxtemp}{suffix}</p>
            {day.tides?.length > 0 && (
              <div className="marine-tides">
                {day.tides.map((tide, i) => (
                  <span key={i} className={`tide-${tide.tide_type?.toLowerCase()}`}>
                    {tide.tide_type} {tide.tideHeight_mt}m @ {tide.tideTime}
                  </span>
                ))}
              </div>
            )}
            {day.hourly?.[0] && (
              <div className="marine-hourly">
                <span>Wave: {day.hourly[0].sig_height_m}m</span>
                <span>Water: {day.hourly[0].water_temp}{suffix}</span>
              </div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
