export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  admin1?: string;
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection?: number;
  weathercode: number;
  time: string;
}

export interface DailyForecastData {
  time: string[];
  weathercode: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

export interface WeatherReport {
  location: GeocodingResult;
  current: CurrentWeather;
  daily: DailyForecastData;
}

export interface WeatherConditionInfo {
  label: string;
  iconName: string;
  category: 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'thunderstorm';
}
