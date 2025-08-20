import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "./app/store";
import { setCityName } from "./app/weatherSlice";
import { fetchCoordinates } from "./apiCalls";

const Weather: React.FC = () => {
  const dispatch = useDispatch();
  const { data, loading, error, cityName, searchedCity } = useSelector(
    (state: RootState) => state.weather
  );

  const handleSearch = (
    e:
      | React.MouseEvent<HTMLButtonElement>
      | React.KeyboardEvent<HTMLInputElement>
  ): void => {
    e.preventDefault();
    if (cityName.trim()) {
      fetchCoordinates(dispatch, cityName.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      handleSearch(e);
    }
  };

  return (
    <div className="weather-app">
      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            value={cityName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              dispatch(setCityName(e.target.value))
            }
            placeholder="Enter Indian city name"
            className="search-input"
            disabled={loading}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={handleSearch}
            disabled={loading || !cityName.trim()}
            className="search-button"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {data && !loading && (
        <div className="weather-card">
          <h2 className="weather-title">Weather in {searchedCity}</h2>

          <div className="weather-grid">
            <div className="weather-item temperature">
              <h3 className="weather-item-title">🌡️ Temperature</h3>
              <p className="weather-value">{data.current?.temperature_2m}°C</p>
            </div>

            <div className="weather-item humidity">
              <h3 className="weather-item-title">💧 Humidity</h3>
              <p className="weather-value">
                {data.current?.relative_humidity_2m}%
              </p>
              <p className="weather-unit">Relative humidity</p>
            </div>

            <div className="weather-item rain">
              <h3 className="weather-item-title">🌧️ Rain</h3>
              <p className="weather-value">{data.current?.rain || 0} mm</p>
              <p className="weather-unit">Current rainfall</p>
            </div>

            <div className="weather-item wind">
              <h3 className="weather-item-title">💨 Wind Speed</h3>
              <p className="weather-value">
                {data.current?.wind_speed_10m} km/h
              </p>
              <p className="weather-unit">At 10m height</p>
            </div>
          </div>

          <div className="last-updated">
            Last updated:{" "}
            {new Date(data.current?.time).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading weather data...</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
