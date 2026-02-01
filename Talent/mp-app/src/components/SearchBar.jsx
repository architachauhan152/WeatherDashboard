import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { toggleFavorite, fetchWeather } from '../features/weatherSlice';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [list, setList] = useState([]);
  const dispatch = useDispatch();
const API_KEY = 'd21504935acd4895bdd151551260102';
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length > 2) {
        const res = await axios.get(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${query}`);
        setList(res.data);
      } else setList([]);
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="search-box">
      <input 
        className="search-input" 
        placeholder="Search city eg. Delhi" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      {list.length > 0 && (
        <ul className="suggestions">
          {list.map(item => (
            <li key={item.id} onClick={() => {
              dispatch(toggleFavorite(item.name));
              dispatch(fetchWeather(item.name));
              setQuery('');
              setList([]);
            }}>
              {item.name}, {item.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;