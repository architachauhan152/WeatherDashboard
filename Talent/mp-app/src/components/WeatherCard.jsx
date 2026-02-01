import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite } from '../features/weatherSlice';
import WeatherChart from './WeatherChart';
import { Star } from 'lucide-react';

const WeatherCard = ({ cityData }) => {
  const dispatch = useDispatch();
  const { unit, favorites } = useSelector(state => state.weather);
  const name = cityData.location.name;
  const isFav = favorites.includes(name);

  const temp = unit === 'celsius' ? cityData.current.temp_c : cityData.current.temp_f;

  return (
    <div className="weather-card">
      <div className="card-top">
        <div>
          <h2 className="city-name">{name}</h2>
          <span className="country">{cityData.location.country}</span>
        </div>
        <button style={{background: 'none', border:'none', cursor:'pointer'}} onClick={() => dispatch(toggleFavorite(name))}>
          <Star size={24} color={isFav ? "#fbbf24" : "#ccc"} fill={isFav ? "#fbbf24" : "none"} />
        </button>
      </div>

      <div className="main-temp">
        <img src={cityData.current.condition.icon} className="weather-icon" alt="icon" />
        <span className="temp-val">{Math.round(temp)}°</span>
        <span style={{fontSize: '14px', color: '#666'}}>{cityData.current.condition.text}</span>
      </div>

      <div className="info-grid">
        <div className="info-item">
          <span className="info-val">{cityData.current.humidity}%</span>
          <span className="info-label">Humidity</span>
        </div>
        <div className="info-item">
          <span className="info-val">{cityData.current.wind_kph} km/h</span>
          <span className="info-label">Wind</span>
        </div>
        <div className="info-item">
          <span className="info-val">{cityData.current.uv}</span>
          <span className="info-label">UV Index</span>
        </div>
      </div>

      <p className="chart-title">24H Temperature Analytics</p>
      <WeatherChart data={cityData.forecast.forecastday[0]} unit={unit} />
    </div>
  );
};

export default WeatherCard;