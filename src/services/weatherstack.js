const API_KEY = 'a42f2494b7a03f636df284720a816548';
const BASE_URL = 'https://api.weatherstack.com';

const buildParams = (params) => {
  const searchParams = new URLSearchParams({ access_key: API_KEY, ...params });
  return searchParams.toString();
};

export const weatherstackAPI = {
  async getCurrent(query, units = 'm') {
    const params = buildParams({ query, units });
    const res = await fetch(`${BASE_URL}/current?${params}`);
    return res.json();
  },

  async getForecast(query, forecastDays = 7, hourly = 0, units = 'm') {
    const params = buildParams({ query, forecast_days: forecastDays, hourly, units });
    const res = await fetch(`${BASE_URL}/forecast?${params}`);
    return res.json();
  },

  async getHistorical(query, historicalDate, hourly = 0, units = 'm') {
    const params = buildParams({ query, historical_date: historicalDate, hourly, units });
    const res = await fetch(`${BASE_URL}/historical?${params}`);
    return res.json();
  },

  async getHistoricalTimeSeries(query, startDate, endDate, hourly = 0, units = 'm') {
    const params = buildParams({
      query,
      historical_date_start: startDate,
      historical_date_end: endDate,
      hourly,
      units,
    });
    const res = await fetch(`${BASE_URL}/historical?${params}`);
    return res.json();
  },

  async getMarine(latitude, longitude, hourly = 1, tide = 'yes', units = 'm') {
    const params = buildParams({ latitude, longitude, hourly, tide, units });
    const res = await fetch(`${BASE_URL}/marine?${params}`);
    return res.json();
  },

  async getAutocomplete(query) {
    const params = buildParams({ query });
    const res = await fetch(`${BASE_URL}/autocomplete?${params}`);
    return res.json();
  },
};
