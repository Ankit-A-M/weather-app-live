import WeatherIcon from './WeatherIcon';

interface ErrorBannerProps {
  message: string;
  onClear?: () => void;
}

export default function ErrorBanner({ message, onClear }: ErrorBannerProps) {
  return (
    <div
      id="error-banner"
      className="bg-rose-950/20 border border-rose-500/30 text-rose-200 p-4 rounded-xl shadow-lg flex items-start justify-between gap-3 animate-fadeIn my-4"
    >
      <div className="flex gap-3">
        <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400 shrink-0">
          <WeatherIcon name="XCircle" size={18} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-rose-300 font-display">
            Operational Intelligence Failure
          </h4>
          <p className="text-xs text-rose-200/95 mt-1 leading-relaxed">
            {message}
          </p>
        </div>
      </div>
      {onClear && (
        <button
          onClick={onClear}
          className="text-rose-400 hover:text-rose-200 transition-colors p-1 hover:bg-rose-500/10 rounded-md"
          aria-label="Dismiss error"
        >
          <WeatherIcon name="XCircle" size={16} />
        </button>
      )}
    </div>
  );
}
