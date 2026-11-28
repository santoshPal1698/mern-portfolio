import axiosClient, { API_BASE_URL } from "./axiosClient";

export const ENDPOINTS = {
  ApiBaseUrl: "https://api.openweathermap.org/data/2.5/weather?q=",
  WeatherKey: "4597602768fd846dd24850ee4afc700d",
};

// Backward-compatibility: attach ApiBaseUrl directly to axiosClient
axiosClient.ApiBaseUrl = API_BASE_URL;

export const PORTFOLIOPOINTS = axiosClient;
export default PORTFOLIOPOINTS;
