export default function WeatherDetails({ weather }) {
  if (!weather) return null;

  return (
    <div className="space-y-2 text-center font-semibold">
      <h1 className="text-5xl font-bold text-gray-800">{weather.current.temp_c}°C</h1>
      <p className="text-gray-600">{weather.location.name}, {weather.location.country}</p>
      <p className="text-gray-500 capitalize">{weather.current.condition.text}</p>
      <div className="flex justify-between pt-4 text-sm text-gray-600">
        <div>
          <p>Humidity</p>
          <p className="font-semibold">{weather.current.humidity}%</p>
        </div>
        <div>
          <p>Wind</p>
          <p className="font-semibold">{weather.current.wind_kph} km/h</p>
        </div>
        <div>
          <p>Feels</p>
          <p className="font-semibold">{weather.current.feelslike_c}°C</p>
        </div>
      </div>
    </div>
  );
}
