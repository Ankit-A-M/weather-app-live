import { useState, useEffect, FormEvent } from 'react';
import { WeatherReport } from './types';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import LogisticsAdvisoryPanel from './components/LogisticsAdvisoryPanel';
import ForecastSpectrumGrid from './components/ForecastSpectrumGrid';
import ErrorBanner from './components/ErrorBanner';
import WeatherIcon from './components/WeatherIcon';

const PRESET_CITIES = [
  { name: 'Tokyo', icon: '🇯🇵' },
  { name: 'London', icon: '🇬🇧' },
  { name: 'Paris', icon: '🇫🇷' },
  { name: 'New York', icon: '🇺🇸' },
  { name: 'Singapore', icon: '🇸🇬' },
  { name: 'Sydney', icon: '🇦🇺' }
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [weatherReport, setWeatherReport] = useState<WeatherReport | null>(null);

  // Search logic that invokes Open-Meteo APIs sequentially
  const handleSearch = async (cityName: string) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError(null);

    try {
      // Step 1: Fetch data from the Open-Meteo Geocoding API
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        cityName
      )}&count=1&language=en&format=json`;
      
      const geoResponse = await fetch(geocodeUrl);
      if (!geoResponse.ok) {
        throw new Error(
          `Geocoding service unavailable (Status: ${geoResponse.status}). Please check your internet connection.`
        );
      }

      const geoData = await geoResponse.json();

      // Step 3: If no city results are found, catch the error and throw descriptive message
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(
          'City not found. Please verify the spelling and try again.'
        );
      }

      // Step 2: Extract latitude, longitude, name, and country from the first returned result
      const targetLocation = geoData.results[0];
      const { latitude, longitude, name, country, country_code, admin1 } = targetLocation;

      // Step 4: Use the extracted coordinates to fetch data from the Open-Meteo Forecast API
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;
      
      const forecastResponse = await fetch(forecastUrl);
      if (!forecastResponse.ok) {
        throw new Error(
          `Forecast service unavailable (Status: ${forecastResponse.status}). Please check query parameters.`
        );
      }

      const forecastData = await forecastResponse.json();

      if (!forecastData.current_weather || !forecastData.daily) {
        throw new Error(
          'Meteorological forecast payload is incomplete or malformed from the forecast server.'
        );
      }

      // Populate successful weather report state
      setWeatherReport({
        location: {
          name,
          latitude,
          longitude,
          country,
          country_code,
          admin1
        },
        current: forecastData.current_weather,
        daily: forecastData.daily
      });
      
      // Update query text to match the matched city name
      setSearchQuery('');
    } catch (err: any) {
      setError(err.message || 'An unexpected telemetry error occurred.');
      setWeatherReport(null);
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  };

  // Run initial fetch on mount to load a default city
  useEffect(() => {
    handleSearch('Tokyo');
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30 selection:text-white">
      {/* Dynamic Background Mesh Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sky-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/5 rounded-full blur-[140px]" />
        <div className="absolute top-[30%] right-[20%] w-[35%] h-[35%] bg-blue-500/5 rounded-full blur-[110px]" />
      </div>

      {/* Main Container */}
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Header Block */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-900">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="p-2 bg-sky-500/10 rounded-xl border border-sky-500/20 text-sky-400">
                <WeatherIcon name="Compass" size={24} className="animate-spin-slow" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white font-display">
                Weather Intelligence App
              </h1>
            </div>
            <p className="text-slate-400 text-sm pl-0.5">
              Operational Insights Powered by Open-Meteo
            </p>
          </div>

          {/* Quick Stats/Metadata Badge */}
          <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800/80 px-4 py-2.5 rounded-xl text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono">Live Ingress Connection</span>
            </div>
            <span className="text-slate-600">|</span>
            <div>
              <span className="font-mono uppercase text-[10px] text-slate-500 mr-1.5">Model</span>
              <span className="font-mono font-medium text-slate-300">WMO-Global v1</span>
            </div>
          </div>
        </header>

        {/* Search and Preset Area */}
        <section id="search-section" className="mb-8">
          <div className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-2xl backdrop-blur-md">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search by city name (e.g., Tokyo, London, Paris)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 pl-11 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/60 transition-colors text-sm font-sans font-medium"
                />
                <div className="absolute left-4 top-3.5 text-slate-500">
                  <WeatherIcon name="MapPin" size={16} />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !searchQuery.trim()}
                className="bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800/80 disabled:text-slate-600 disabled:border-slate-800 text-slate-950 font-semibold py-3 px-8 rounded-xl transition-all font-display text-sm flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed border border-sky-400 shadow-md shadow-sky-500/10 active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <WeatherIcon name="RefreshCw" size={16} className="animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Analyze</span>
                    <WeatherIcon name="ArrowRight" size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Popular presets */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-900">
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider mr-2">
                Quick Presets:
              </span>
              {PRESET_CITIES.map((city) => (
                <button
                  key={city.name}
                  onClick={() => handleSearch(city.name)}
                  disabled={loading}
                  className="bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800/80 hover:border-slate-700/80 text-xs font-medium px-3.5 py-1.5 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>{city.icon}</span>
                  <span>{city.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Error State Banner */}
        {error && (
          <div className="mb-6">
            <ErrorBanner message={error} onClear={() => setError(null)} />
          </div>
        )}

        {/* Loading Indicator for Initial Load */}
        {initialLoading && (
          <div className="flex-1 flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-sky-500/10 rounded-2xl border border-sky-500/20 text-sky-400 mb-4 animate-pulse">
              <WeatherIcon name="RefreshCw" size={36} className="animate-spin" />
            </div>
            <p className="text-sm font-mono text-slate-400 animate-pulse">
              Initializing meteorology matrix...
            </p>
          </div>
        )}

        {/* Dashboard Panels (Only show if weather report is active) */}
        {!initialLoading && weatherReport && (
          <div className="space-y-6">
            {/* Top Row: Current Weather & Intelligence Advisory */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Current Weather Card (1/3 Width on Desktop) */}
              <div className="lg:col-span-1">
                <CurrentWeatherCard data={weatherReport} />
              </div>

              {/* Intelligence & Logistics Advisory Panel (2/3 Width on Desktop) */}
              <div className="lg:col-span-2">
                <LogisticsAdvisoryPanel data={weatherReport} />
              </div>
            </div>

            {/* Bottom Row: 7-Day Forecast Grid (Full Width) */}
            <div className="w-full">
              <ForecastSpectrumGrid data={weatherReport} />
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-900 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span>Data provided via open-source </span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-sky-400 hover:underline hover:text-sky-300 font-medium"
            >
              Open-Meteo
            </a>
            <span> (under Creative Commons Attribution 4.0 International License)</span>
          </div>
          <div className="font-mono text-[10px] text-slate-600">
            WEATHER_INTEL_SERVICE_OK // UTC_2026
          </div>
        </footer>

      </div>
    </div>
  );
}
