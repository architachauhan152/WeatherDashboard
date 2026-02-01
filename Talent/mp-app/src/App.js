import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeather, toggleUnit } from './features/weatherSlice';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { favorites, cities, unit } = useSelector(state => state.weather);

  useEffect(() => {
    const refreshData = () => {
      favorites.forEach(city => dispatch(fetchWeather(city)));
    };
    
    refreshData();
    const timer = setInterval(refreshData, 60000); 
    return () => clearInterval(timer);
  }, [favorites, dispatch]);

  return (
    <div className="app-container">
      <header className="header">
        <h1 style={{letterSpacing: '-1px', color: 'blue', fontWeight: 800}}>Weather Analytics Dashboard</h1>
        <button className="btn-unit" onClick={() => dispatch(toggleUnit())}>
          Units: {unit === 'celsius' ? '°C' : '°F'}
        </button>
      </header>

      <SearchBar />

      <div className="dashboard-grid">
        {favorites.map(city => (
          cities[city] ? (
            <WeatherCard key={city} cityData={cities[city]} />
          ) : (
            <div key={city} className="card">Loading {city}...</div>
          )
        ))}
      </div>
    </div>
  );
}
export default App;