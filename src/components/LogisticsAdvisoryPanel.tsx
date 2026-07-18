import { WeatherReport } from '../types';
import { generateRecommendation } from '../utils';
import WeatherIcon from './WeatherIcon';

interface LogisticsAdvisoryPanelProps {
  data: WeatherReport;
}

export default function LogisticsAdvisoryPanel({ data }: LogisticsAdvisoryPanelProps) {
  const { current, daily } = data;
  
  // Extract today's max temperature from the forecast
  const todayMaxTemp = daily.temperature_2m_max[0] ?? current.temperature;
  const recommendation = generateRecommendation(current.weathercode, todayMaxTemp);

  // Set colors based on recommendation risk levels
  const themeColors = {
    danger: {
      border: 'border-rose-500/30',
      bg: 'bg-rose-950/20',
      accent: 'text-rose-400 bg-rose-500/10',
      text: 'text-rose-200',
      checkIcon: 'text-rose-400',
      bulletBg: 'bg-rose-500/10'
    },
    warning: {
      border: 'border-amber-500/30',
      bg: 'bg-amber-950/20',
      accent: 'text-amber-400 bg-amber-500/10',
      text: 'text-amber-200',
      checkIcon: 'text-amber-400',
      bulletBg: 'bg-amber-500/10'
    },
    info: {
      border: 'border-sky-500/30',
      bg: 'bg-sky-950/20',
      accent: 'text-sky-400 bg-sky-500/10',
      text: 'text-sky-200',
      checkIcon: 'text-sky-400',
      bulletBg: 'bg-sky-500/10'
    },
    success: {
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-950/10',
      accent: 'text-emerald-400 bg-emerald-500/10',
      text: 'text-emerald-200',
      checkIcon: 'text-emerald-400',
      bulletBg: 'bg-emerald-500/10'
    }
  };

  const colors = themeColors[recommendation.type];

  // Helper icon for alert container
  const getAlertIcon = () => {
    switch (recommendation.type) {
      case 'danger':
        return 'XCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'info':
        return 'Info';
      default:
        return 'CheckCircle';
    }
  };

  return (
    <div id="logistics-advisory-panel" className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl h-full flex flex-col justify-between">
      <div>
        {/* Title Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
          <div>
            <h3 className="text-lg font-semibold text-slate-100 tracking-tight font-display">
              Planning Recommendation
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Automated logistics decision matrix
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-slate-800 border border-slate-700 text-slate-300">
            <span>Core Logic v1.2</span>
          </div>
        </div>

        {/* Dynamic Highlight Card */}
        <div className={`mt-5 p-4 rounded-xl border ${colors.border} ${colors.bg} flex gap-4 items-start`}>
          <div className={`p-2.5 rounded-lg ${colors.accent} shrink-0`}>
            <WeatherIcon name={getAlertIcon()} size={22} />
          </div>
          <div className="flex-1">
            <h4 className={`text-sm font-semibold tracking-wide uppercase font-mono ${colors.accent.split(' ')[0]}`}>
              {recommendation.title}
            </h4>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              {recommendation.description}
            </p>
          </div>
        </div>

        {/* Actionable Checklists */}
        <div className="mt-5">
          <h5 className="text-xs font-mono tracking-wider uppercase text-slate-400 mb-3 flex items-center gap-2">
            <span>Operational Dispatch Checklist</span>
          </h5>
          <div className="space-y-2.5">
            {recommendation.checklist.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-slate-900/40 p-3 rounded-lg border border-slate-800/60 hover:border-slate-800 transition-colors">
                <div className={`p-1 rounded-md ${colors.bulletBg} shrink-0 text-xs font-bold mt-0.5 ${colors.checkIcon}`}>
                  {idx + 1}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Insight Disclaimer */}
      <div className="mt-6 pt-4 border-t border-slate-800/60 text-[11px] text-slate-500 leading-normal flex items-center justify-between">
        <span>Based on today's local peak temp: <strong className="text-slate-300 font-mono">{Math.round(todayMaxTemp)}°C</strong></span>
        <span>• Updates automatically</span>
      </div>
    </div>
  );
}
