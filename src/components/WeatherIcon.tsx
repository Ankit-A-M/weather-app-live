import {
  Sun,
  SunDim,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudHail,
  Snowflake,
  CloudLightning,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
  Wind,
  Thermometer,
  Calendar,
  Compass,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  MapPin,
  RefreshCw,
  HelpCircle
} from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function WeatherIcon({ name, className = '', size = 24 }: WeatherIconProps) {
  switch (name) {
    case 'Sun':
      return <Sun className={className} size={size} />;
    case 'SunDim':
      return <SunDim className={className} size={size} />;
    case 'CloudSun':
      return <CloudSun className={className} size={size} />;
    case 'Cloud':
      return <Cloud className={className} size={size} />;
    case 'CloudFog':
      return <CloudFog className={className} size={size} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={className} size={size} />;
    case 'CloudRain':
      return <CloudRain className={className} size={size} />;
    case 'CloudRainWind':
      return <CloudRainWind className={className} size={size} />;
    case 'CloudSnow':
      return <CloudSnow className={className} size={size} />;
    case 'CloudHail':
      return <CloudHail className={className} size={size} />;
    case 'Snowflake':
      return <Snowflake className={className} size={size} />;
    case 'CloudLightning':
      return <CloudLightning className={className} size={size} />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} size={size} />;
    case 'CheckCircle':
      return <CheckCircle className={className} size={size} />;
    case 'Info':
      return <Info className={className} size={size} />;
    case 'XCircle':
      return <XCircle className={className} size={size} />;
    case 'Wind':
      return <Wind className={className} size={size} />;
    case 'Thermometer':
      return <Thermometer className={className} size={size} />;
    case 'Calendar':
      return <Calendar className={className} size={size} />;
    case 'Compass':
      return <Compass className={className} size={size} />;
    case 'ArrowRight':
      return <ArrowRight className={className} size={size} />;
    case 'TrendingDown':
      return <TrendingDown className={className} size={size} />;
    case 'TrendingUp':
      return <TrendingUp className={className} size={size} />;
    case 'MapPin':
      return <MapPin className={className} size={size} />;
    case 'RefreshCw':
      return <RefreshCw className={className} size={size} />;
    default:
      return <HelpCircle className={className} size={size} />;
  }
}
