export default function SearchBar({ city, setCity, getWeather }) {
  return (
    <div className="flex space-x-2">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
        className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
      />
      <button
        onClick={getWeather}
        className="px-4 py-2 bg-sky-700 text-white rounded-full hover:bg-sky-600 transition"
      >
        Search
      </button>
    </div>
  );
}
