import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type WeatherData, type GeocodingResult } from "../apiCalls";

interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string;
  cityName: string;
  searchedCity: string;
  geocodingData: GeocodingResult | null;
}

const initialState: WeatherState = {
  data: null,
  loading: false,
  error: "",
  cityName: "",
  searchedCity: "",
  geocodingData: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<WeatherData | null>) => {
      state.data = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setCityName: (state, action: PayloadAction<string>) => {
      state.cityName = action.payload;
    },
    setSearchedCity: (state, action: PayloadAction<string>) => {
      state.searchedCity = action.payload;
    },
    setGeocodingData: (
      state,
      action: PayloadAction<GeocodingResult | null>
    ) => {
      state.geocodingData = action.payload;
    },
  },
});

export const {
  setData,
  setLoading,
  setError,
  setCityName,
  setSearchedCity,
  setGeocodingData,
} = weatherSlice.actions;
export default weatherSlice.reducer;
