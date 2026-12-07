import { useState, useEffect } from "react";

const cities = [
  { name: "Kathmandu", lat: 27.72, lon: 85.32 },
  { name: "London", lat: 51.51, lon: -0.13 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "Tokyo", lat: 35.68, lon: 139.65 },
  { name: "Sydney", lat: -33.87, lon: 151.21 },
  { name: "Cairo", lat: 30.04, lon: 31.24 },
];

function getCondition(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Cloudy";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  return "Thunderstorm";
}

function Home() {
  const [cityName, setCityName] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(localStorage.getItem("unit") || "C");

  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const city = cities.find((c) => c.name === cityName);
        const url =
          "https://api.open-meteo.com/v1/forecast?latitude=" + city.lat +
          "&longitude=" + city.lon +
          "&current=temperature_2m,relative_humidity_2m,weather_code";
        const res = await fetch(url);
        const data = await res.json();
        setWeather({
          temp: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          condition: getCondition(data.current.weather_code),
        });
      } catch (err) {
        setError("Could not load weather. Try again.");
      }
      setLoading(false);
    }
    loadWeather();
  }, [cityName]);

  function toggleUnit() {
    setUnit(unit === "C" ? "F" : "C");
  }
  function showTemp(c) {
    return unit === "C" ? Math.round(c) : Math.round((c * 9) / 5 + 32);
  }

  return (
    <div>
      <h1>Weather Dashboard</h1>

      <label htmlFor="city">Choose a city: </label>
      <select id="city" value={cityName} onChange={(e) => setCityName(e.target.value)}>
        {cities.map((c) => (
          <option key={c.name} value={c.name}>{c.name}</option>
        ))}
      </select>

      <button onClick={toggleUnit}>Switch to °{unit === "C" ? "F" : "C"}</button>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="card">
          <h2>{cityName}</h2>
          <p className="temp">{showTemp(weather.temp)}°{unit}</p>
          <p>Conditions: {weather.condition}</p>
          <p>Humidity: {weather.humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default Home;