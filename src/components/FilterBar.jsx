export function FilterBar({
  unit,
  onUnitChange,
  forecastDays,
  onForecastDaysChange,
  showForecastDays = false,
  showUnit = true,
}) {
  return (
    <div className="filter-bar">
      {showUnit && (
        <div className="filter-group">
          <span className="filter-label">Unit</span>
          <select
            value={unit}
            onChange={(e) => onUnitChange(e.target.value)}
            className="filter-select"
          >
            <option value="m">Metric (°C)</option>
            <option value="f">Fahrenheit (°F)</option>
            <option value="s">Scientific (K)</option>
          </select>
        </div>
      )}
      {showForecastDays && (
        <div className="filter-group">
          <span className="filter-label">Forecast days</span>
          <select
            value={forecastDays}
            onChange={(e) => onForecastDaysChange(Number(e.target.value))}
            className="filter-select"
          >
            {[1, 3, 5, 7, 14].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
