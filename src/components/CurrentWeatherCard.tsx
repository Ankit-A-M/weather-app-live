import { WeatherReport } from '../types';
import { interpretWeatherCode } from '../utils';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherCardProps {
  data: WeatherReport;
}

export default function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const { location, current } = data;
  const condition = interpretWeatherCode(current.weathercode);

  return (
    <div id="current-weather-card" className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between h-full min-h-[300px]">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div>
        <div className="flex items-center gap-2 text-slate-400 text-xs font-mono tracking-wider uppercase">
          <WeatherIcon name="MapPin" size={12} className="text-sky-400" />
          <span>Current Conditions</span>
        </div>
        <h2 className="text-2xl font-semibold text-white tracking-tight mt-1 flex items-baseline gap-2 font-display">
          {location.name}
          {location.country && (
            <span className="text-sm font-normal text-slate-400">
              , {location.country}
            </span>
          )}
        </h2>
        {location.admin1 && (
          <p className="text-xs text-slate-500 font-sans mt-0.5">{location.admin1}</p>
        )}
      </div>

      {/* Temp and Icon Container */}
      <div className="my-6 flex items-center justify-between">
        <div>
          <div className="flex items-baseline">
            <span className="text-6xl font-bold tracking-tighter text-slate-50 font-display">
              {Math.round(current.temperature)}
            </span>
            <span className="text-3xl font-medium text-sky-400 ml-1 font-display">°C</span>
          </div>
          <p className="text-base font-medium text-slate-300 mt-2 flex items-center gap-1.5">
            {condition.label}
          </p>
        </div>
        <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50 shadow-inner">
          <WeatherIcon name={condition.iconName} size={54} className="text-sky-400 animate-pulse" />
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800/50 rounded-lg text-slate-400">
            <WeatherIcon name="Wind" size={16} className="text-slate-300" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Wind Speed</p>
            <p className="text-sm font-semibold text-slate-200 font-mono">{current.windspeed} km/h</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800/50 rounded-lg text-slate-400">
            <WeatherIcon name="Thermometer" size={16} className="text-slate-300" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Geocoordinates</p>
            <p className="text-sm font-semibold text-slate-200 font-mono text-ellipsis overflow-hidden whitespace-nowrap" title={`${location.latitude.toFixed(2)}°, ${location.longitude.toFixed(2)}°`}>
              {location.latitude.toFixed(1)}°, {location.longitude.toFixed(1)}°
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
