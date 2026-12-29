import {useEffect, useState} from 'react';
import {
  CloudFog,
  CloudRain,
  LocateFixed,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import {
  GLOW_COLORS,
  PRESET_CITIES,
  SEASON_PRESETS,
  searchCitiesByName,
  type AtmosphereSettings,
  type CityOption,
  type GlowColorKey,
  type SeasonMode,
  type WeatherSnapshot,
} from '../data/atmosphere';

interface AtmospherePanelProps {
  open: boolean;
  onClose: () => void;
  settings: AtmosphereSettings;
  weather: WeatherSnapshot | null;
  weatherLoading: boolean;
  weatherError: string | null;
  onToggleAutoWeather: (enabled: boolean) => void;
  onSelectCity: (city: CityOption) => void;
  onLocateMe: () => void;
  onRefreshWeather: () => void;
  onSelectSeason: (season: SeasonMode) => void;
  onUpdateSettings: (partial: Partial<AtmosphereSettings>) => void;
  onResetSettings: () => void;
}

const SEASON_ORDER: SeasonMode[] = ['winter', 'spring', 'summer', 'autumn'];
const GLOW_COLOR_ORDER: GlowColorKey[] = [
  'cool-white',
  'forest-green',
  'warm-amber',
  'moon-blue',
];

export function AtmospherePanel({
  open,
  onClose,
  settings,
  weather,
  weatherLoading,
  weatherError,
  onToggleAutoWeather,
  onSelectCity,
  onLocateMe,
  onRefreshWeather,
  onSelectSeason,
  onUpdateSettings,
  onResetSettings,
}: AtmospherePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<CityOption[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setSearchResults([]);
      setSearchError(null);
      return;
    }

    const timer = window.setTimeout(async () => {
      setSearching(true);
      setSearchError(null);
      try {
        const results = await searchCitiesByName(trimmed);
        setSearchResults(results);
        if (results.length === 0) {
          setSearchError('لم نعثر على مدينة بهذا الاسم.');
        }
      } catch {
        setSearchError('تعذّر البحث عن المدينة حالياً.');
      } finally {
        setSearching(false);
      }
    }, 420);

    return () => window.clearTimeout(timer);
  }, [searchQuery, open]);

  if (!open) return null;

  const handleChooseSearchResult = (city: CityOption) => {
    onSelectCity(city);
    setSearchQuery('');
    setSearchResults([]);
    setSearchError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center sm:justify-start bg-black/55 backdrop-blur-[3px] p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="atmosphere-panel-title"
      onClick={onClose}
    >
      <div
        className="modal-panel w-full max-w-[430px] max-h-[90vh] sm:max-h-[calc(100vh-2.5rem)] flex flex-col overflow-hidden rounded-[26px] bg-[#0d1811]/94 backdrop-blur-xl text-[#e9efe4] border border-white/16 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/12">
          <div>
            <h2
              id="atmosphere-panel-title"
              className="text-lg font-bold text-white leading-snug"
            >
              إعدادات الأجواء والفصول
            </h2>
            <p className="mt-1 text-xs text-[#9fb0a4] leading-relaxed">
              اضبط مزاج الصفحة تلقائياً حسب طقس مدينتك أو يدوياً على هواك.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق إعدادات الأجواء"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 text-[#e9efe4] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {/* 1. Manual Seasons Quick Switch (placed first for instant access) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">الفصول الأربعة</h3>
              {!settings.autoWeather && settings.seasonOverrideActive && (
                <span className="text-[11px] text-[#9bc1a7]">تحكم يدوي</span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {SEASON_ORDER.map((seasonKey) => {
                const preset = SEASON_PRESETS[seasonKey];
                const active = settings.season === seasonKey;
                return (
                  <button
                    key={seasonKey}
                    type="button"
                    onClick={() => onSelectSeason(seasonKey)}
                    className={`relative overflow-hidden flex items-end min-h-[82px] rounded-2xl p-3 text-right border transition-all cursor-pointer group ${
                      active
                        ? 'border-white/60 shadow-[0_0_18px_rgba(244,248,242,0.18)]'
                        : 'border-white/14 hover:border-white/35'
                    }`}
                  >
                    <img
                      src={preset.image}
                      alt={preset.label}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute inset-0 transition-opacity ${
                        active
                          ? 'bg-gradient-to-t from-black/80 via-black/45 to-black/15'
                          : 'bg-gradient-to-t from-black/85 via-black/55 to-black/30'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10 flex items-start gap-2 min-w-0">
                      <span
                        className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-white/50 shadow-sm"
                        style={{backgroundColor: preset.swatch}}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-white drop-shadow-sm">
                          {preset.label}
                        </span>
                        <span className="block mt-0.5 text-[10px] leading-snug text-white/80 line-clamp-1">
                          {preset.subtitle}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <hr className="border-white/10" />

          {/* 2. Auto Weather Section */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  الوضع التلقائي حسب المدينة
                </h3>
                <p className="text-[11.5px] text-[#9fb0a4]">
                  يجلب الطقس الفعلي عبر Open-Meteo بلا مفتاح API
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.autoWeather}
                onClick={() => onToggleAutoWeather(!settings.autoWeather)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  settings.autoWeather
                    ? 'bg-[#6f9c7e] border-[#9bc1a7]/60'
                    : 'bg-white/10 border-white/20'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                    settings.autoWeather ? '-translate-x-5' : '-translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Quiet Live Weather Line */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#182c1f]/75 border border-white/12 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                {weather ? (
                  weather.isDay ? (
                    <Sun className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-[#94b8e0] shrink-0" />
                  )
                ) : (
                  <CloudFog className="w-3.5 h-3.5 text-[#9fb0a4] shrink-0" />
                )}

                <span className="text-[#e9efe4] truncate tabular-nums">
                  {weatherLoading
                    ? 'جاري قراءة حالة الطقس...'
                    : weatherError
                      ? weatherError
                      : weather
                        ? `${weather.cityName} الآن: ${weather.temperature}°C — ${weather.description}`
                        : settings.city
                          ? `المدينة المختارة: ${settings.city.name} (فعّل الوضع التلقائي)`
                          : 'اختر مدينة لعرض طقسها الحالي'}
                </span>
              </div>

              {settings.city && (
                <button
                  type="button"
                  onClick={onRefreshWeather}
                  disabled={weatherLoading}
                  aria-label="تحديث الطقس"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#b3c2b6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${weatherLoading ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>

            {/* City Search & Geolocation */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#9fb0a4] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن أي مدينة..."
                  className="w-full rounded-xl bg-white/6 border border-white/14 pr-9 pl-3 py-2 text-xs text-white placeholder:text-[#8ea193] focus:border-white/35 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={onLocateMe}
                disabled={weatherLoading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/8 border border-white/16 px-3 py-2 text-[11.5px] font-medium text-[#e9efe4] hover:bg-white/14 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#9bc1a7]" />
                <span>موقعي</span>
              </button>
            </div>

            {/* Search Dropdown Results */}
            {(searching || searchResults.length > 0 || searchError) && (
              <div className="rounded-xl bg-[#0a130d] border border-white/14 divide-y divide-white/8 overflow-hidden">
                {searching && (
                  <p className="px-3.5 py-2.5 text-xs text-[#9fb0a4]">جاري البحث...</p>
                )}
                {!searching && searchError && (
                  <p className="px-3.5 py-2.5 text-xs text-[#d9a76a]">{searchError}</p>
                )}
                {!searching &&
                  searchResults.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleChooseSearchResult(city)}
                      className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-right text-xs text-[#e9efe4] hover:bg-white/8 transition-colors cursor-pointer"
                    >
                      <span className="font-medium">{city.name}</span>
                      {city.country && (
                        <span className="text-[#8ea193] text-[11px]">{city.country}</span>
                      )}
                    </button>
                  ))}
              </div>
            )}

            {/* Preset Saudi Cities */}
            <div className="flex flex-wrap gap-1.5">
              {PRESET_CITIES.map((city) => {
                const isSelected = settings.city?.id === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => onSelectCity(city)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#f4f8f2]/18 border-[#f4f8f2]/50 text-white'
                        : 'bg-white/5 border-white/10 text-[#b3c2b6] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </section>

          <hr className="border-white/10" />

          {/* 3. Fine Sliders: Glow, Fog, Rain, Color */}
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-white">ضبط الإضاءة والأجواء</h3>

            {/* Cool White Glow Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#dce4de]">
                  <Sparkles className="w-3.5 h-3.5 text-[#b3c2b6]" />
                  <span>شدة التوهج</span>
                </span>
                <span className="text-[#9fb0a4] tabular-nums">{settings.glowIntensity}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.glowIntensity}
                onChange={(e) =>
                  onUpdateSettings({
                    glowIntensity: Number(e.target.value),
                    autoWeather: false,
                  })
                }
                aria-label="شدة التوهج"
                className="calm-slider"
              />
            </div>

            {/* Fog Density Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#dce4de]">
                  <CloudFog className="w-3.5 h-3.5 text-[#b3c2b6]" />
                  <span>كثافة الضباب</span>
                </span>
                <span className="text-[#9fb0a4] tabular-nums">{settings.fogDensity}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.fogDensity}
                onChange={(e) =>
                  onUpdateSettings({
                    fogDensity: Number(e.target.value),
                    autoWeather: false,
                  })
                }
                aria-label="كثافة الضباب"
                className="calm-slider"
              />
            </div>

            {/* Rain Toggle + Droplets Slider */}
            <div className="space-y-2.5 rounded-2xl bg-white/4 border border-white/10 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#dce4de]">
                  <CloudRain className="w-3.5 h-3.5 text-[#b3c2b6]" />
                  <span>تأثير المطر الخفيف</span>
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.rainEnabled}
                  onClick={() =>
                    onUpdateSettings({
                      rainEnabled: !settings.rainEnabled,
                      autoWeather: false,
                    })
                  }
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                    settings.rainEnabled
                      ? 'bg-[#6f9c7e] border-[#9bc1a7]/60'
                      : 'bg-white/10 border-white/20'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                      settings.rainEnabled ? '-translate-x-4' : '-translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-[#9fb0a4] whitespace-nowrap">كثافة القطرات</span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  disabled={!settings.rainEnabled}
                  value={settings.rainDensity}
                  onChange={(e) =>
                    onUpdateSettings({
                      rainDensity: Number(e.target.value),
                      autoWeather: false,
                    })
                  }
                  aria-label="كثافة قطرات المطر"
                  className="calm-slider"
                />
                <span className="text-[11px] text-[#9fb0a4] tabular-nums w-8 text-left">
                  {settings.rainDensity}%
                </span>
              </div>
            </div>

            {/* Primary Lighting Color */}
            <div className="space-y-2.5">
              <span className="block text-xs text-[#dce4de]">لون الإضاءة الأساسية</span>
              <div className="grid grid-cols-2 gap-2">
                {GLOW_COLOR_ORDER.map((key) => {
                  const item = GLOW_COLORS[key];
                  const active = settings.glowColor === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        onUpdateSettings({
                          glowColor: key,
                          autoWeather: false,
                        })
                      }
                      className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/14 border-white/45 text-white'
                          : 'bg-white/4 border-white/10 text-[#b3c2b6] hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full shrink-0 border border-white/30"
                        style={{
                          backgroundColor: item.hex,
                          boxShadow: active ? `0 0 10px rgba(${item.rgb}, 0.65)` : 'none',
                        }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-white/12 bg-[#070d09]/55">
          <button
            type="button"
            onClick={onResetSettings}
            className="inline-flex items-center gap-1.5 text-xs text-[#9fb0a4] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة الضبط</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#f4f8f2]/18 border border-white/35 px-5 py-2 text-xs font-semibold text-white hover:bg-[#f4f8f2]/28 transition-colors cursor-pointer"
          >
            تم
          </button>
        </div>
      </div>
    </div>
  );
}
