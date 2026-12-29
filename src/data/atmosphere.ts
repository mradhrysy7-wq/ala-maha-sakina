export type SeasonMode = 'winter' | 'spring' | 'summer' | 'autumn';
export type GlowColorKey = 'cool-white' | 'forest-green' | 'warm-amber' | 'moon-blue';
export type ThemeMode = 'light' | 'dark' | 'rain';

export interface CityOption {
  id: string;
  name: string;
  lat: number;
  lon: number;
  country?: string;
}

export interface WeatherSnapshot {
  cityName: string;
  lat: number;
  lon: number;
  temperature: number;
  weatherCode: number;
  isDay: boolean;
  description: string;
  fetchedAt: number;
}

export interface AtmosphereSettings {
  autoWeather: boolean;
  city: CityOption | null;
  season: SeasonMode;
  seasonOverrideActive: boolean;
  glowIntensity: number; // 0..100
  fogDensity: number; // 0..100
  rainEnabled: boolean;
  rainDensity: number; // 10..100
  glowColor: GlowColorKey;
}

export const PRESET_CITIES: CityOption[] = [
  {id: 'riyadh', name: 'الرياض', lat: 24.7136, lon: 46.6753, country: 'السعودية'},
  {id: 'jeddah', name: 'جدة', lat: 21.5433, lon: 39.1728, country: 'السعودية'},
  {id: 'taif', name: 'الطائف', lat: 21.2703, lon: 40.4158, country: 'السعودية'},
  {id: 'abha', name: 'أبها', lat: 18.2164, lon: 42.5053, country: 'السعودية'},
  {id: 'jazan', name: 'جيزان', lat: 16.8892, lon: 42.5511, country: 'السعودية'},
  {id: 'dammam', name: 'الدمام', lat: 26.4207, lon: 50.0888, country: 'السعودية'},
  {id: 'makkah', name: 'مكة', lat: 21.3891, lon: 39.8579, country: 'السعودية'},
  {id: 'madinah', name: 'المدينة المنورة', lat: 24.5247, lon: 39.5692, country: 'السعودية'},
];

export const GLOW_COLORS: Record<
  GlowColorKey,
  {label: string; rgb: string; hex: string}
> = {
  'cool-white': {label: 'أبيض بارد', rgb: '244, 248, 242', hex: '#f4f8f2'},
  'forest-green': {label: 'أخضر غابي', rgb: '111, 156, 126', hex: '#6f9c7e'},
  'warm-amber': {label: 'كهرماني دافئ', rgb: '217, 167, 106', hex: '#d9a76a'},
  'moon-blue': {label: 'أزرق قمري', rgb: '148, 184, 224', hex: '#94b8e0'},
};

export const SEASON_PRESETS: Record<
  SeasonMode,
  {
    label: string;
    subtitle: string;
    swatch: string;
    image: string;
    recommendedTheme: ThemeMode;
    glowColor: GlowColorKey;
    glowIntensity: number;
    fogDensity: number;
    rainEnabled: boolean;
    rainDensity: number;
  }
> = {
  winter: {
    label: 'الشتاء',
    subtitle: 'غابة ضبابية، إسفلت رطب ومصباح بارد',
    swatch: '#3a4f52',
    image: '/assets/winter-road.webp',
    recommendedTheme: 'rain',
    glowColor: 'cool-white',
    glowIntensity: 64,
    fogDensity: 56,
    rainEnabled: true,
    rainDensity: 58,
  },
  spring: {
    label: 'الربيع',
    subtitle: 'أخضر مريمي وعاجي مع إضاءة صباحية ضبابية',
    swatch: '#86a680',
    image: '/assets/spring-blossom.webp',
    recommendedTheme: 'light',
    glowColor: 'forest-green',
    glowIntensity: 56,
    fogDensity: 32,
    rainEnabled: false,
    rainDensity: 25,
  },
  summer: {
    label: 'الصيف',
    subtitle: 'تدرجات ذهبية وكريمية وأشعة شمس دافئة',
    swatch: '#e0bc78',
    image: '/assets/summer-meadow.webp',
    recommendedTheme: 'light',
    glowColor: 'warm-amber',
    glowIntensity: 68,
    fogDensity: 14,
    rainEnabled: false,
    rainDensity: 20,
  },
  autumn: {
    label: 'الخريف',
    subtitle: 'تراكوتا وعنبري ترابي بضوء آخر النهار',
    swatch: '#b86b46',
    image: '/assets/autumn-leaves.webp',
    recommendedTheme: 'light',
    glowColor: 'warm-amber',
    glowIntensity: 64,
    fogDensity: 40,
    rainEnabled: false,
    rainDensity: 30,
  },
};

export const DEFAULT_ATMOSPHERE_SETTINGS: AtmosphereSettings = {
  autoWeather: false,
  city: PRESET_CITIES[2], // الطائف
  season: 'winter',
  seasonOverrideActive: false,
  glowIntensity: 55,
  fogDensity: 26,
  rainEnabled: true,
  rainDensity: 55,
  glowColor: 'cool-white',
};

export function describeWmoCode(code: number): string {
  if (code === 0) return 'سماء صافية';
  if (code === 1) return 'صحو غالباً';
  if (code === 2) return 'غائم جزئياً';
  if (code === 3) return 'غائم';
  if (code === 45) return 'ضباب خفيف';
  if (code === 48) return 'ضباب كثيف';
  if (code >= 51 && code <= 55) return 'رذاذ خفيف';
  if (code >= 56 && code <= 57) return 'رذاذ بارد';
  if (code === 61) return 'مطر خفيف';
  if (code === 63) return 'مطر معتدل';
  if (code === 65) return 'مطر غزير';
  if (code >= 66 && code <= 67) return 'مطر بارد';
  if (code >= 71 && code <= 77) return 'تساقط ثلجي خفيف';
  if (code >= 80 && code <= 82) return 'زخات مطر';
  if (code >= 85 && code <= 86) return 'زخات ثلجية';
  if (code >= 95 && code <= 99) return 'عاصفة رعدية';
  return 'أجواء معتدلة';
}

export function isRainyWmoCode(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 99);
}

export function isFoggyWmoCode(code: number): boolean {
  return code === 45 || code === 48;
}

export function mapWeatherToAtmosphere(
  weather: WeatherSnapshot
): {
  theme: ThemeMode;
  season: SeasonMode;
  glowColor: GlowColorKey;
  glowIntensity: number;
  fogDensity: number;
  rainEnabled: boolean;
  rainDensity: number;
} {
  const {temperature, weatherCode, isDay} = weather;
  const month = new Date().getMonth() + 1; // 1..12

  if (isRainyWmoCode(weatherCode)) {
    return {
      theme: 'rain',
      season: 'winter',
      glowColor: 'cool-white',
      glowIntensity: 68,
      fogDensity: 54,
      rainEnabled: true,
      rainDensity: weatherCode >= 65 || weatherCode >= 95 ? 82 : 58,
    };
  }

  if (isFoggyWmoCode(weatherCode) || temperature < 15) {
    return {
      theme: isDay ? 'dark' : 'rain',
      season: 'winter',
      glowColor: isDay ? 'cool-white' : 'moon-blue',
      glowIntensity: 56,
      fogDensity: isFoggyWmoCode(weatherCode) ? 74 : 58,
      rainEnabled: false,
      rainDensity: 35,
    };
  }

  if (temperature <= 26) {
    const isSpringMonth = month >= 3 && month <= 8;
    if (isSpringMonth) {
      return {
        theme: isDay ? 'light' : 'dark',
        season: 'spring',
        glowColor: isDay ? 'forest-green' : 'moon-blue',
        glowIntensity: 48,
        fogDensity: 18,
        rainEnabled: false,
        rainDensity: 25,
      };
    }
    return {
      theme: isDay ? 'light' : 'dark',
      season: 'autumn',
      glowColor: 'warm-amber',
      glowIntensity: 54,
      fogDensity: 32,
      rainEnabled: false,
      rainDensity: 30,
    };
  }

  // Hot & sunny (> 26°C)
  return {
    theme: isDay ? 'light' : 'dark',
    season: 'summer',
    glowColor: 'warm-amber',
    glowIntensity: isDay ? 60 : 46,
    fogDensity: 10,
    rainEnabled: false,
    rainDensity: 20,
  };
}

export async function fetchWeatherForCoords(
  lat: number,
  lon: number,
  cityName: string
): Promise<WeatherSnapshot> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,weather_code,is_day&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('WEATHER_FETCH_FAILED');
  }
  const data = await res.json();
  const current = data?.current;
  if (!current || typeof current.temperature_2m !== 'number') {
    throw new Error('WEATHER_DATA_INVALID');
  }
  const code = Number(current.weather_code ?? 0);
  return {
    cityName,
    lat,
    lon,
    temperature: Math.round(current.temperature_2m),
    weatherCode: code,
    isDay: Number(current.is_day ?? 1) === 1,
    description: describeWmoCode(code),
    fetchedAt: Date.now(),
  };
}

export async function searchCitiesByName(query: string): Promise<CityOption[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=5&language=ar&format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('CITY_SEARCH_FAILED');
  }
  const data = await res.json();
  if (!Array.isArray(data?.results)) return [];
  return data.results.map((item: Record<string, unknown>) => ({
    id: `${item.id ?? `${item.latitude}-${item.longitude}`}`,
    name: String(item.name ?? trimmed),
    lat: Number(item.latitude),
    lon: Number(item.longitude),
    country: item.country ? String(item.country) : undefined,
  }));
}
