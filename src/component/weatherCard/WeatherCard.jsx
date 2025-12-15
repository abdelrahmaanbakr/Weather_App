import React, { useState } from 'react'
import SearchBar from '../searchBar/SearchBar'
import WeatherDetails from '../weatherDetails/WeatherDetails'
import axios from 'axios';

export default function WeatherCard() {
  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState('')
  const API_KEY = "584afb906f4d4c0eb7c194928251412";

  async function getWeather() {
    if (!city) return ;

    try {
      const res = await axios.get('https://api.weatherapi.com/v1/current.json', {
        params: {
          key: API_KEY,
          q: city
        }
      });
      setWeather(res.data)
    } catch (err) {
      console.error(err);
      alert("City not found or error!")
    }
  }
   function getIcon(conditionText) {
    const text = conditionText.toLowerCase();

    if (text.includes("thunder") || text.includes("storm")) return "⛈️";
    if (text.includes("rain") || text.includes("drizzle")) return "🌧️";
    if (text.includes("snow") || text.includes("sleet") || text.includes("hail")) return "❄️";
    if (text.includes("fog") || text.includes("mist")) return "🌫️";
    if (text.includes("cloud") && text.includes("sun")) return "🌤️"; // partly cloudy
    if (text.includes("cloud")) return "☁️";
    if (text.includes("sun") || text.includes("clear")) return "☀️";

    return "🌥️"; // default
}

  return (
    <div className='container mx-auto bg-white rounded-2xl w-[360px] shadow-md p-6 space-y-4'>
       <SearchBar city={city} setCity={setCity} getWeather={getWeather} />
        <div className='text-center text-6xl'>
        {weather ? getIcon(weather.current.condition.text) : "🌥️"}
      </div>
       <WeatherDetails weather={weather} />
    </div>
  )
}
