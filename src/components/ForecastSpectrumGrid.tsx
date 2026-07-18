import { WeatherReport } from '../types';
import { interpretWeatherCode, formatDateString } from '../utils';
import WeatherIcon from './WeatherIcon';

interface ForecastSpectrumGridProps {
  data: WeatherReport;
}

export default function ForecastSpectrumGrid({ data }: ForecastSpectrumGridProps) {
  const { daily } = data;

  return (
    <div id="forecast-spectrum-grid" className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 shadow-xl w-full">
      {/* Grid Header */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/80">
        <div>
          <h3 className="text-lg font-semibold text-slate-100 tracking-tight font-display">
            7-Day Forecast Spectrum Grid
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Extended geographic meteorological outlook
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
          <WeatherIcon name="Calendar" size={14} className="text-sky-400" />
          <span>7-Day Cycle</span>
        </div>
      </div>

      {/* Grid Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.time.map((timeStr, idx) => {
          const code = daily.weathercode[idx] ?? 0;
          const maxTemp = daily.temperature_2m_max[idx] ?? 0;
          const minTemp = daily.temperature_2m_min[idx] ?? 0;
          
          const condition = interpretWeatherCode(code);
          const isToday = idx === 0;

          return (
            <div
              key={timeStr}
              className={`p-4 rounded-xl border flex flex-col items-center justify-between transition-all duration-200 group hover:translate-y-[-2px] ${
                isToday
                  ? 'bg-slate-800/80 border-sky-500/40 shadow-lg shadow-sky-500/5'
                  : 'bg-slate-950/40 border-slate-800/60 hover:bg-slate-900/60 hover:border-slate-700/60'
              }`}
            >
              {/* Day Identifier */}
              <div className="text-center">
                <p className={`text-xs font-mono font-medium uppercase tracking-wider ${isToday ? 'text-sky-400' : 'text-slate-400'}`}>
                  {isToday ? 'TODAY' : formatDateString(timeStr).split(',')[0]}
                </p>
                <p className="text-xs text-slate-500 font-sans mt-0.5">
                  {formatDateString(timeStr).split(',')[1] ?? formatDateString(timeStr)}
                </p>
              </div>

              {/* Icon Container */}
              <div className="my-4 p-3 bg-slate-900/80 rounded-xl border border-slate-800/50 group-hover:border-slate-700/50 transition-colors flex items-center justify-center">
                <WeatherIcon
                  name={condition.iconName}
                  className={`${isToday ? 'text-sky-400' : 'text-slate-300 group-hover:text-sky-400'} transition-colors`}
                  size={26}
                />
              </div>

              {/* Condition Tag */}
              <div className="text-center w-full min-h-[32px] flex items-center justify-center">
                <span className="text-[11px] font-medium text-slate-300 leading-tight block truncate max-w-full" title={condition.label}>
                  {condition.label}
                </span>
              </div>

              {/* Temp Spectrum */}
              <div className="mt-3 pt-2.5 border-t border-slate-800/80 w-full flex justify-center items-center gap-1.5 text-xs">
                <span className="font-semibold font-mono text-slate-100">{Math.round(maxTemp)}°</span>
                <span className="text-slate-600 font-mono">/</span>
                <span className="font-medium font-mono text-slate-400">{Math.round(minTemp)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
