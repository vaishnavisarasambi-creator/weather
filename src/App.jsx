import { useState, useEffect } from 'react';
import { weatherstackAPI } from './services/weatherstack';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { CurrentWeather } from './views/CurrentWeather';
import { ForecastWeather } from './views/ForecastWeather';
import { HistoricalWeather } from './views/HistoricalWeather';
import { MarineWeather } from './views/MarineWeather';
import { LocationView } from './views/LocationView';
import './App.css';

const TABS = [
  { id: 'current', label: 'Current' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'historical', label: 'Historical' },
  { id: 'marine', label: 'Marine' },
  { id: 'location', label: 'Location' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [searchQuery, setSearchQuery] = useState('New York');
  const [unit, setUnit] = useState('m');
  const [forecastDays, setForecastDays] = useState(7);
  const [histDate, setHistDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().slice(0, 10);
  });
  const [marineLat, setMarineLat] = useState('40.71');
  const [marineLon, setMarineLon] = useState('-74.01');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCurrent = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await weatherstackAPI.getCurrent(searchQuery, unit);
      if (res.error) throw new Error(res.error.info || 'API error');
      setData(res);
      if (res.location?.lat && res.location?.lon) {
        setMarineLat(res.location.lat);
        setMarineLon(res.location.lon);
      }
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchForecast = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await weatherstackAPI.getForecast(searchQuery, forecastDays, 0, unit);
      if (res.error) throw new Error(res.error.info || 'API error');
      setData(res);
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistorical = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await weatherstackAPI.getHistorical(searchQuery, histDate, 0, unit);
      if (res.error) throw new Error(res.error.info || 'API error');
      setData(res);
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchMarine = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await weatherstackAPI.getMarine(marineLat, marineLon, 1, 'yes', unit);
      if (res.error) throw new Error(res.error.info || 'API error');
      setData(res);
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSelect = (item) => {
    const displayLabel = item?.name
      ? `${item.name}${item.country ? `, ${item.country}` : ''}`
      : item?.query;
    const apiQuery = displayLabel || (item?.lat != null && item?.lon != null
      ? `${item.lat},${item.lon}`
      : searchQuery);
    setSearchQuery(apiQuery);
  };

  const runFetch = () => {
    if (activeTab === 'current' || activeTab === 'location') fetchCurrent();
    else if (activeTab === 'forecast') fetchForecast();
    else if (activeTab === 'historical') fetchHistorical();
    else if (activeTab === 'marine') fetchMarine();
  };

  useEffect(() => {
    if (!searchQuery || (activeTab !== 'current' && activeTab !== 'location')) return;
    const t = setTimeout(() => fetchCurrent(), 500);
    return () => clearTimeout(t);
  }, [searchQuery, activeTab]);

  return (
    <div className="app">
      <header className="app-header glass-card">
        <h1 className="app-title">Weather Monitor</h1>
        <p className="app-tagline">Real-time weather data powered by WeatherStack</p>
      </header>

      <nav className="app-nav glass-card">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="app-controls glass-card">
        <div className="controls-row">
          {(activeTab === 'current' || activeTab === 'forecast' || activeTab === 'historical' || activeTab === 'location') && (
            <div className="search-wrap">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSelect={handleSearchSelect}
                placeholder="Search city or location..."
              />
            </div>
          )}
          {activeTab === 'marine' && (
            <div className="marine-coords">
              <input
                type="text"
                placeholder="Latitude"
                value={marineLat}
                onChange={(e) => setMarineLat(e.target.value)}
                className="coord-input"
              />
              <input
                type="text"
                placeholder="Longitude"
                value={marineLon}
                onChange={(e) => setMarineLon(e.target.value)}
                className="coord-input"
              />
            </div>
          )}
          {activeTab === 'historical' && (
            <div className="hist-date-wrap">
              <label>Date</label>
              <input
                type="date"
                value={histDate}
                onChange={(e) => setHistDate(e.target.value)}
                className="date-input"
              />
            </div>
          )}
          <FilterBar
            unit={unit}
            onUnitChange={setUnit}
            forecastDays={forecastDays}
            onForecastDaysChange={setForecastDays}
            showForecastDays={activeTab === 'forecast'}
            showUnit={true}
          />
        </div>
        <button className="btn-fetch" onClick={runFetch} disabled={loading}>
          {loading ? 'Loading...' : 'Get Weather'}
        </button>
      </div>

      {error && (
        <div className="app-error glass-card">
          {error}
        </div>
      )}

      <main className="app-main">
        {loading && !data && (
          <div className="loading-state glass-card">Loading...</div>
        )}
        {!loading && activeTab === 'current' && data && (
          <CurrentWeather data={data} unit={unit} />
        )}
        {!loading && activeTab === 'forecast' && data && (
          <ForecastWeather data={data} unit={unit} />
        )}
        {!loading && activeTab === 'historical' && data && (
          <HistoricalWeather data={data} unit={unit} />
        )}
        {!loading && activeTab === 'marine' && data && (
          <MarineWeather data={data} unit={unit} />
        )}
        {!loading && activeTab === 'location' && data && (
          <LocationView data={data} />
        )}
        {!loading && !data && !error && (
          <div className="empty-state glass-card">
            Use the controls above to fetch weather data.
            {activeTab === 'current' && ' Enter a location and press "Get Weather" or select from suggestions.'}
          </div>
        )}
      </main>
    </div>
  );
}
