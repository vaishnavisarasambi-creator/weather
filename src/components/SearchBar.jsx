import { useState, useEffect, useRef } from 'react';
import { weatherstackAPI } from '../services/weatherstack';

export function SearchBar({
  value,
  onChange,
  onSelect,
  placeholder = 'Search location...',
  disabled = false,
}) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchSuggestions = async (q) => {
    if (!q || q.length < 2) {
      setSuggestions([]);
      return;
    }
    setLoading(true);
    try {
      const data = await weatherstackAPI.getAutocomplete(q);
      setSuggestions(data.results || []);
      setOpen(true);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    onChange?.(v);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(v), 300);
  };

  const handleSelect = (item) => {
    const label = item.name ? `${item.name}${item.country ? `, ${item.country}` : ''}` : item.query;
    setQuery(label);
    setSuggestions([]);
    setOpen(false);
    onSelect?.(item);
  };

  return (
    <div ref={wrapperRef} className="search-bar-wrapper">
      <div className="search-input-wrap">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          className="search-input"
          value={query}
          onChange={handleInputChange}
          onFocus={() => suggestions.length && setOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
        />
        {loading && <span className="search-loading">...</span>}
      </div>
      {open && suggestions.length > 0 && (
        <ul className="search-suggestions">
          {suggestions.map((item, i) => (
            <li
              key={i}
              className="search-suggestion-item"
              onClick={() => handleSelect(item)}
            >
              <span>{item.name}{item.country ? `, ${item.country}` : ''}</span>
              {item.region && <small>{item.region}</small>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
