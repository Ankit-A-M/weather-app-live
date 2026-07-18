import { WeatherConditionInfo } from './types';

export function interpretWeatherCode(code: number): WeatherConditionInfo {
  switch (code) {
    case 0:
      return { label: 'Clear Sky', iconName: 'Sun', category: 'clear' };
    case 1:
      return { label: 'Mainly Clear', iconName: 'SunDim', category: 'clear' };
    case 2:
      return { label: 'Partly Cloudy', iconName: 'CloudSun', category: 'cloudy' };
    case 3:
      return { label: 'Overcast', iconName: 'Cloud', category: 'cloudy' };
    case 45:
      return { label: 'Fog', iconName: 'CloudFog', category: 'fog' };
    case 48:
      return { label: 'Depositing Rime Fog', iconName: 'CloudFog', category: 'fog' };
    case 51:
      return { label: 'Light Drizzle', iconName: 'CloudDrizzle', category: 'rain' };
    case 53:
      return { label: 'Moderate Drizzle', iconName: 'CloudDrizzle', category: 'rain' };
    case 55:
      return { label: 'Dense Drizzle', iconName: 'CloudDrizzle', category: 'rain' };
    case 56:
      return { label: 'Light Freezing Drizzle', iconName: 'CloudSnow', category: 'snow' };
    case 57:
      return { label: 'Dense Freezing Drizzle', iconName: 'CloudSnow', category: 'snow' };
    case 61:
      return { label: 'Slight Rain', iconName: 'CloudRain', category: 'rain' };
    case 63:
      return { label: 'Moderate Rain', iconName: 'CloudRain', category: 'rain' };
    case 65:
      return { label: 'Heavy Rain', iconName: 'CloudRainWind', category: 'rain' };
    case 66:
      return { label: 'Light Freezing Rain', iconName: 'CloudHail', category: 'snow' };
    case 67:
      return { label: 'Heavy Freezing Rain', iconName: 'CloudHail', category: 'snow' };
    case 71:
      return { label: 'Slight Snowfall', iconName: 'Snowflake', category: 'snow' };
    case 73:
      return { label: 'Moderate Snowfall', iconName: 'Snowflake', category: 'snow' };
    case 75:
      return { label: 'Heavy Snowfall', iconName: 'Snowflake', category: 'snow' };
    case 77:
      return { label: 'Snow Grains', iconName: 'Snowflake', category: 'snow' };
    case 80:
      return { label: 'Slight Rain Showers', iconName: 'CloudRain', category: 'rain' };
    case 81:
      return { label: 'Moderate Rain Showers', iconName: 'CloudRain', category: 'rain' };
    case 82:
      return { label: 'Violent Rain Showers', iconName: 'CloudRainWind', category: 'rain' };
    case 85:
      return { label: 'Slight Snow Showers', iconName: 'Snowflake', category: 'snow' };
    case 86:
      return { label: 'Heavy Snow Showers', iconName: 'Snowflake', category: 'snow' };
    case 95:
      return { label: 'Thunderstorm', iconName: 'CloudLightning', category: 'thunderstorm' };
    case 96:
      return { label: 'Thunderstorm with Slight Hail', iconName: 'CloudLightning', category: 'thunderstorm' };
    case 99:
      return { label: 'Thunderstorm with Heavy Hail', iconName: 'CloudLightning', category: 'thunderstorm' };
    default:
      return { label: 'Unknown Condition', iconName: 'Cloud', category: 'cloudy' };
  }
}

export interface Recommendation {
  title: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  description: string;
  checklist: string[];
}

export function generateRecommendation(code: number, maxTemp: number): Recommendation {
  // Severe Heat Alert
  if (maxTemp > 35) {
    return {
      title: 'Severe Heat Advisory',
      type: 'danger',
      description: `Extreme temperature warning: High risks associated with maximum heat levels reaching ${maxTemp}°C. Outdoor physical tasks are highly discouraged.`,
      checklist: [
        'Maintain continuous high hydration protocols for all active staff.',
        'Avoid all high-intensity outdoor operational activities between 11:00 AM and 4:00 PM.',
        'Validate secondary backup power for HVAC/Cooling refrigeration equipment.',
        'Ensure access to air-conditioned rest zones for staff.'
      ]
    };
  }

  // Thunderstorm
  const tstormCodes = [95, 96, 99];
  if (tstormCodes.includes(code)) {
    return {
      title: 'Thunderstorm & Lightning Warning',
      type: 'danger',
      description: 'Active lightning and electrical storm threat detected. Immediate precautions required to secure field operations.',
      checklist: [
        'Cease all elevated outdoor operations and outdoor metallic structures work.',
        'Direct all personnel to secure, fully enclosed dry structures.',
        'Unplug sensitive electronic diagnostic gear or mission-critical local machines.',
        'Verify that all outdoor storage covers are locked down tightly.'
      ]
    };
  }

  // Snow & Freezing Rain codes
  const snowCodes = [56, 57, 66, 67, 71, 73, 75, 77, 85, 86];
  if (snowCodes.includes(code)) {
    return {
      title: 'Winter Precipitation & Road Hazard Alert',
      type: 'warning',
      description: 'Snow, freezing rain, or winter precipitation observed. Expect slippery roads, reduced visibility, and logistical delays.',
      checklist: [
        'Warn fleet drivers and transit operators about icy and hazardous surface conditions.',
        'Ensure salting or snow clearing equipment is active on pathways.',
        'Equip outdoor staff with winter survival gear and thermal layers.',
        'Consider rescheduling non-essential delivery and logistics routes.'
      ]
    };
  }

  // Rain codes
  const rainCodes = [51, 53, 55, 61, 63, 65, 80, 81, 82];
  if (rainCodes.includes(code)) {
    return {
      title: 'Rain & Wet Operations Advisory',
      type: 'info',
      description: 'Active rainfall detected. Advising waterproof gear and precautions for wet-environment logistics.',
      checklist: [
        'Advise umbrellas, water-resistant layers, and waterproof boots for staff.',
        'Expect extended braking distances; instruct team to drive slowly.',
        'Cover moisture-sensitive cargo and materials before moving them.',
        'Inspect drainage areas and stormwater pathways to prevent pooling.'
      ]
    };
  }

  // Clear Sky & Mainly Clear with cool or warm temperature
  if (code === 0 || code === 1) {
    return {
      title: 'Optimal Operational Conditions',
      type: 'success',
      description: 'Clear, stable weather conditions. Highly favorable for all outdoor operations, transit planning, and structural tasks.',
      checklist: [
        'Approve all priority outdoor work and field construction.',
        'A perfect day to accelerate logistical shipments and physical site inspections.',
        'Standard light apparel with basic UV protective gear recommended.',
        'No precipitation risks are active for the current cycle.'
      ]
    };
  }

  // Overcast, cloudy, foggy (standard cool conditions)
  return {
    title: 'Standard Stable Weather Conditions',
    type: 'success',
    description: 'Overcast, cloudy, or foggy skies. Direct solar glare is minimized. Safe conditions for standard outdoor operational workflows.',
    checklist: [
      'Standard physical workflows approved. Overcast sky provides cool working relief.',
      'Check local visibility if fog persists, and turn on high-visibility markers.',
      'Stable temperatures support normal equipment load thresholds.',
      'No active precipitation is forecast to disrupt tasks.'
    ]
  };
}

export function formatDateString(dateStr: string): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    }
    return dateStr;
  } catch (e) {
    return dateStr;
  }
}
