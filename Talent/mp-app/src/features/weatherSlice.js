import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = 'd21504935acd4895bdd151551260102'; 

export const fetchWeather = createAsyncThunk(
  'weather/fetch', 
  async (city, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=no`
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    cities: {},
    favorites: JSON.parse(localStorage.getItem('weather_favs')) || ['New Delhi'],
    unit: 'celsius',
    error: null
  },
  reducers: {
    toggleUnit: (state) => { 
      state.unit = state.unit === 'celsius' ? 'fahrenheit' : 'celsius'; 
    },
    toggleFavorite: (state, action) => {
      const name = action.payload;
      if (state.favorites.includes(name)) {
        state.favorites = state.favorites.filter(c => c !== name);
      } else {
        state.favorites.push(name);
      }
      localStorage.setItem('weather_favs', JSON.stringify(state.favorites));
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.cities[action.payload.location.name] = action.payload;
        state.error = null;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.error = "API Key Error or City Not Found";
        console.error("Fetch Error:", action.payload);
      });
  }
});

export const { toggleUnit, toggleFavorite } = weatherSlice.actions;
export default weatherSlice.reducer;