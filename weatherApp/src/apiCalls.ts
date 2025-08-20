import {
  setLoading,
  setError,
  setData,
  setSearchedCity,
} from "./app/weatherSlice";

export interface WeatherData {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    rain: number;
    wind_speed_10m: number;
    time: string;
  };
  current_units: {
    temperature_2m: string;
    relative_humidity_2m: string;
    rain: string;
    wind_speed_10m: string;
  };
}

export interface GeocodingResult {
  results?: Array<{
    latitude: number;
    longitude: number;
    name: string;
    admin1: string;
    country: string;
  }>;
}

export const fetchWeatherData = async (
  dispatch: any,
  latitude: number,
  longitude: number,
  city: string
): Promise<void> => {
  try {
    dispatch(setLoading(true));
    dispatch(setError(""));

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m&timezone=auto`
    );

    if (!response.ok) {
      throw new Error("Weather data fetch failed");
    }

    const result: WeatherData = await response.json();
    dispatch(setData(result));
    dispatch(setSearchedCity(city));
  } catch (err) {
    dispatch(setError("Failed to fetch weather data"));
    console.error(err);
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchCoordinates = async (
  dispatch: any,
  city: string
): Promise<void> => {
  try {
    dispatch(setLoading(true));
    dispatch(setError(""));

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city
      )}&count=1&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error("Geocoding failed");
    }

    const result: GeocodingResult = await response.json();

    if (!result.results || result.results.length === 0) {
      throw new Error("City not found");
    }

    const { latitude, longitude, name, admin1, country } = result.results[0];

    if (country !== "India") {
      const indiaResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city + " India"
        )}&count=10&language=en&format=json`
      );
      const indiaResult: GeocodingResult = await indiaResponse.json();
      const indianCity = indiaResult.results?.find(
        (r) => r.country === "India"
      );

      if (indianCity) {
        await fetchWeatherData(
          dispatch,
          indianCity.latitude,
          indianCity.longitude,
          `${indianCity.name}, ${indianCity.admin1}`
        );
      } else {
        throw new Error("Indian city not found. Please try another city name.");
      }
    } else {
      await fetchWeatherData(
        dispatch,
        latitude,
        longitude,
        `${name}, ${admin1}`
      );
    }
  } catch (err) {
    dispatch(setError((err as Error).message));
    dispatch(setLoading(false));
  }
};
