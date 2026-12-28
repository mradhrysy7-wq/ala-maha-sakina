import {useEffect, useMemo, useState} from 'react';
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowLeft,
  Bookmark,
  Check,
  CloudRain,
  Menu,
  Moon,
  RefreshCw,
  Sun,
  X,
} from 'lucide-react';
import {
  ARTICLES,
  DAILY_HABITS,
  MARQUEE_PHRASES,
  ROAD_NOTES,
  type Article,
  type ArticleCategory,
} from './data/articles';
import {
  ArticleIllustration,
  HabitIllustration,
  HeroIllustration,
  RainyRoadCardIllustration,
  StarMark,
} from './components/Illustrations';
import {RainCanvas} from './components/RainCanvas';
import {ArticleModal} from './components/ArticleModal';
import {InfoModal, type InfoModalType} from './components/InfoModal';

type ThemeMode = 'light' | 'dark' | 'rain';

const THEME_ORDER: ThemeMode[] = ['light', 'dark', 'rain'];

const THEME_META: Record<ThemeMode, {label: string; nextLabel: string}> = {
  light: {label: 'فاتح', nextLabel: 'التبديل إلى الوضع الداكن'},
  dark: {label: 'داكن', nextLabel: 'التبديل إلى أجواء مطر'},
  rain: {label: 'أجواء مطر', nextLabel: 'التبديل إلى الوضع الفاتح'},
};

const STORAGE_KEYS = {
  theme: 'ala-mahl-theme',
  rainBright: 'ala-mahl-rain-bright',
  rainActive: 'ala-mahl-rain-active',
  savedArticles: 'ala-mahl-saved-articles',
  checkedSteps: 'ala-mahl-checked-steps',
  habitHistory: 'ala-mahl-habit-history',
  habitIndex: 'ala-mahl-habit-index',
};

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark' || attr === 'rain') return attr;
  if (document.documentElement.classList.contains('rain')) return 'rain';
  if (document.documentElement.classList.contains('dark')) return 'dark';
  return 'light';
}

const FILTER_CATEGORIES: ArticleCategory[] = [
  'الكل',
  'نسمة خفيفة',
  'حنين لطيف',
  'ملاذ سريع',
  'ابتسامة عابرة',
  'سكينة',
];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [rainBright, setRainBright] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.rainBright, true)
  );
  const [rainEnabled, setRainEnabled] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.rainActive, true)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'المحفوظة'>('الكل');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [roadNoteIndex, setRoadNoteIndex] = useState(0);

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedArticles, [])
  );

  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.checkedSteps, {})
  );

  const [habitHistory, setHabitHistory] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.habitHistory, {})
  );

  const [habitIndex, setHabitIndex] = useState<number>(() => {
    const stored = readStorage<number>(STORAGE_KEYS.habitIndex, 0);
    return Number.isInteger(stored) && stored >= 0 && stored < DAILY_HABITS.length ? stored : 0;
  });

  const todayKey = useMemo(() => getTodayKey(), []);
  const isTodayHabitDone = Boolean(habitHistory[todayKey]);
  const completedDaysCount = useMemo(
    () => Object.values(habitHistory).filter(Boolean).length,
    [habitHistory]
  );
  const currentHabit = DAILY_HABITS[habitIndex];
  const currentRoadNote = ROAD_NOTES[roadNoteIndex];

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'rain', 'rain-bright');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'rain') {
      root.classList.add('dark', 'rain');
      if (rainBright) root.classList.add('rain-bright');
    }
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme, rainBright]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.rainBright, JSON.stringify(rainBright));
    } catch {
      // Ignore storage errors
    }
  }, [rainBright]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.rainActive, JSON.stringify(rainEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [rainEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedArticles, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.checkedSteps, JSON.stringify(checkedSteps));
    } catch {
      // Ignore storage errors
    }
  }, [checkedSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.habitHistory, JSON.stringify(habitHistory));
    } catch {
      // Ignore storage errors
    }
  }, [habitHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.habitIndex, JSON.stringify(habitIndex));
    } catch {
      // Ignore storage errors
    }
  }, [habitIndex]);

  const cycleTheme = () => {
    setTheme((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    });
  };

  const toggleSaveArticle = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleStep = (articleId: string, stepIndex: number) => {
    const key = `${articleId}:${stepIndex}`;
    setCheckedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleTodayHabit = () => {
    setHabitHistory((prev) => ({
      ...prev,
      [todayKey]: !prev[todayKey],
    }));
  };

  const nextHabit = () => {
    setHabitIndex((prev) => (prev + 1) % DAILY_HABITS.length);
  };

  const nextRoadNote = () => {
    setRoadNoteIndex((prev) => (prev + 1) % ROAD_NOTES.length);
  };

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'الكل') return ARTICLES;
    if (selectedCategory === 'المحفوظة') {
      return ARTICLES.filter((a) => savedIds.includes(a.id));
    }
    return ARTICLES.filter((a) => a.filterGroup === selectedCategory);
  }, [selectedCategory, savedIds]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const marqueeItems = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  const renderThemeIcon = () => {
    if (theme === 'light') {
      return <Sun className="w-3.5 h-3.5 text-[#B88B68]" strokeWidth={1.9} />;
    }
    if (theme === 'dark') {
      return <Moon className="w-3.5 h-3.5 text-[#D8A971]" strokeWidth={1.9} />;
    }
    return <CloudRain className="w-3.5 h-3.5 text-[#f4f8f2]" strokeWidth={1.9} />;
  };

  const isRain = theme === 'rain';

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-[#F7F6F2] dark:bg-[#161A17] rain:bg-transparent text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#e9efe4] transition-colors duration-300"
    >
      {/* Multi-Layer Cinematic Night-Forest Lighting & Animated Rain (Rain Theme only) */}
      {isRain && (
        <>
          <div className="canopy-light-layer" aria-hidden="true" />
          <div className="red-bokeh-layer" aria-hidden="true" />
          <div className="road-glow-layer" aria-hidden="true" />
          <RainCanvas active={rainEnabled} />
        </>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/92 dark:bg-[#161A17]/92 rain:bg-[#070d09]/75 backdrop-blur-xl border-b border-[#2D4230]/8 dark:border-[#E8EAE6]/10 rain:border-white/15 rain:shadow-lg rain:shadow-black/40">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Right Zone: Brand mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            {isRain ? (
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#122117] border border-white/25 shadow-[0_0_16px_rgba(244,248,242,0.2)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f4f8f2] shadow-[0_0_10px_#f4f8f2]" />
              </span>
            ) : (
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5EAE3] dark:bg-[#263027] text-[#2D4230] dark:text-[#9AB496] text-sm font-bold transition-colors group-hover:bg-[#DCE4D9] dark:group-hover:bg-[#2F3B30]">
                م
              </span>
            )}
            <span
              className={`font-bold tracking-tight ${
                isRain
                  ? 'font-amiri text-2xl text-white brand-glow'
                  : 'text-[19px] text-[#2D4230] dark:text-[#E8EAE6]'
              }`}
            >
              {isRain ? 'على مَهْل' : 'على مَهل'}
            </span>
          </a>

          {/* Center Zone: Calm Navigation Links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6]"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="text-[#2D4230] dark:text-[#E8EAE6] rain:text-white hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              الرئيسية
            </a>
            <a
              href="#articles"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('articles');
              }}
              className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              لحظات وهدوء
            </a>
            <a
              href="#habit"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('habit');
              }}
              className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              عادة اليوم
            </a>
            <button
              type="button"
              onClick={() => setInfoModal('about')}
              className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              عن الموقع
            </button>
          </nav>

          {/* Left Zone: 3-Way Theme Toggle + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`${THEME_META[theme].label} — ${THEME_META[theme].nextLabel}`}
              title={`${THEME_META[theme].label} (${THEME_META[theme].nextLabel})`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2D4230]/14 dark:border-[#E8EAE6]/16 rain:border-white/22 bg-white/65 dark:bg-[#202621] rain:bg-[#182c1f]/80 px-3 py-1.5 text-xs font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-white hover:bg-[#E5EAE3]/75 dark:hover:bg-[#2A332B] rain:hover:bg-[#24422f]/90 rain:shadow-[0_0_14px_rgba(244,248,242,0.12)] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              {renderThemeIcon()}
              <span>{THEME_META[theme].label}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('articles')}
              className="hidden lg:inline-flex items-center gap-2 rounded-xl border border-[#2D4230]/20 dark:border-[#E8EAE6]/20 rain:border-white/22 px-4 py-2 text-[13px] font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#f4f8f2] hover:bg-[#2D4230] hover:text-[#F7F6F2] hover:border-[#2D4230] dark:hover:bg-[#E8EAE6] dark:hover:text-[#161A17] rain:hover:bg-white/16 rain:hover:border-white/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              <span>ابدأ القراءة</span>
              <ArrowDownLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2D4230]/14 dark:border-[#E8EAE6]/16 rain:border-white/22 text-[#2D4230] dark:text-[#E8EAE6] rain:text-white hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] rain:hover:bg-[#182c1f] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Calm mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 rain:border-white/15 bg-[#F7F6F2] dark:bg-[#161A17] rain:bg-[#070d09]/95 px-5 py-5 space-y-4">
            <nav className="flex flex-col gap-3 text-base font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#e9efe4]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="text-right py-1.5 cursor-pointer"
              >
                الرئيسية
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('articles')}
                className="text-right py-1.5 cursor-pointer"
              >
                لحظات وهدوء
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('habit')}
                className="text-right py-1.5 cursor-pointer"
              >
                عادة اليوم
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setInfoModal('about');
                }}
                className="text-right py-1.5 cursor-pointer"
              >
                عن الموقع
              </button>
            </nav>
            <button
              type="button"
              onClick={() => scrollToSection('articles')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#2D4230]/22 dark:border-[#E8EAE6]/22 rain:border-white/22 rain:bg-[#182c1f] py-2.5 text-sm font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-white cursor-pointer"
            >
              <span>ابدأ القراءة</span>
              <ArrowDownLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10">
        {/* Hero Section: Night-Forest Cinematic layout in Rain mode; Warm Editorial split in Light/Dark */}
        {isRain ? (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24 text-center">
            <div className="relative inline-block">
              <div className="absolute -inset-x-12 -inset-y-8 bg-[#f4f8f2]/10 blur-3xl rounded-full pointer-events-none" />

              {/* Distant Red Signal Badge */}
              <div className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#122117]/90 border border-white/15 text-xs sm:text-sm text-[#e9efe4] mb-7 shadow-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e05252] signal-dot animate-pulse-slow" />
                <span>الخطوة التالية على مَهل</span>
              </div>

              {/* Luminous Amiri Headline */}
              <h1 className="relative font-amiri text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.35] hero-glow-text">
                على مَهْل...
                <span className="block mt-2 text-2xl sm:text-4xl lg:text-5xl font-normal text-[#e9efe4]/95">
                  حيث يهدأ الضجيج وتصفو الروح
                </span>
              </h1>
            </div>

            <p className="mt-7 text-base sm:text-lg lg:text-xl text-[#b3c2b6] leading-9 max-w-2xl mx-auto font-light">
              مساحة عربية هادئة تشبه السير على طريقٍ مبتلٍّ بالمطر وسط الغابة؛ حيث الإضاءة ناعمة،
              والخطى متأنية، وكل كلمةٍ هنا وُضعت لتمنح قلبك طمأنينة.
            </p>

            {/* Primary & Atmospheric Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('articles')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-[#f4f8f2]/16 text-white border border-[#f4f8f2]/45 shadow-[0_0_20px_rgba(244,248,242,0.16)] hover:bg-[#f4f8f2]/24 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>ابدأ القراءة</span>
                <ArrowDownLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setRainBright((prev) => !prev)}
                aria-pressed={rainBright}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-white/20 bg-[#182c1f]/75 text-white hover:bg-[#24422f]/90 hover:border-white/40 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sun className={`w-4 h-4 ${rainBright ? 'text-amber-200' : 'text-[#b3c2b6]'}`} />
                <span>{rainBright ? 'إضاءة ساطعة' : 'إضاءة خافتة'}</span>
              </button>

              <button
                type="button"
                onClick={() => setRainEnabled((prev) => !prev)}
                aria-pressed={rainEnabled}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-white/20 bg-[#182c1f]/75 text-white hover:bg-[#24422f]/90 hover:border-white/40 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <CloudRain className="w-4 h-4 text-[#f4f8f2]" />
                <span>{rainEnabled ? 'المطر يعمل' : 'المطر متوقف'}</span>
              </button>
            </div>

            {/* Hero Visual Strip: Wet Asphalt Road Perspective */}
            <div className="mt-10 sm:mt-14 max-w-4xl mx-auto rounded-3xl overflow-hidden border border-white/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_rgba(244,248,242,0.08)] bg-[#0d1811]/90 relative">
              <RainyRoadCardIllustration />

              <div className="absolute bottom-3 right-4 left-4 sm:bottom-4 sm:right-6 sm:left-6 flex items-center justify-between text-xs sm:text-sm text-[#e9efe4] bg-[#070d09]/70 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e05252] signal-dot" />
                  <span>لا تستعجل الوصول.. جمال الطريق في هدوئه.</span>
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('articles')}
                  className="hidden sm:inline-flex items-center gap-1 text-white font-medium hover:underline cursor-pointer"
                >
                  <span>تصفح المكتبة</span>
                  <span>←</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Right Column (RTL first): Typography & CTAs */}
              <div className="lg:col-span-6 lg:pl-6 order-1">
                <div className="flex items-center gap-3 mb-7 sm:mb-8">
                  <span
                    className="inline-block h-[1px] w-7 bg-[#6E856B]/70 dark:bg-[#9AB496]/70"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] font-medium text-[#5F665E] dark:text-[#A9B2A8]">
                    الخطوة التالية على مَهل
                  </span>
                </div>

                <h1 className="text-[clamp(2.7rem,6.2vw,4.7rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#2D4230] dark:text-[#E8EAE6] [text-wrap:balance]">
                  <span className="block">طريق أهدأ..</span>
                  <span className="block mt-1">
                    خطوة{' '}
                    <span className="text-[#6E856B] dark:text-[#9AB496]">بقدرك.</span>
                  </span>
                </h1>

                <p className="mt-7 text-[15.5px] sm:text-[17px] leading-[1.85] text-[#5F665E] dark:text-[#B1BAB0] max-w-[44ch]">
                  مساحة هادئة تجمع المقالات القصيرة ولحظات البهجة والسكينة؛ اختر ما يريحك
                  اليوم، من دون ضغط الكمال.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
                  <button
                    type="button"
                    onClick={() => scrollToSection('articles')}
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-[#2D4230] dark:bg-[#9AB496] text-[#F7F6F2] dark:text-[#161A17] px-7 py-3.5 text-[14.5px] font-semibold hover:opacity-92 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>ابدأ القراءة</span>
                    <ArrowDownLeft className="w-4 h-4" strokeWidth={1.8} />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('habit')}
                    className="inline-flex items-center gap-2 py-2 text-[14.5px] font-medium text-[#2D4230] dark:text-[#E8EAE6] hover:text-[#6E856B] dark:hover:text-[#9AB496] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>عادة اليوم</span>
                    <ArrowDown className="w-4 h-4" strokeWidth={1.8} />
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 flex items-center gap-2.5 text-[13px] text-[#5F665E] dark:text-[#9EA89D]">
                  <StarMark className="w-3.5 h-3.5 text-[#6E856B] dark:text-[#9AB496] shrink-0" />
                  <span>قراءة خفيفة، وبطاقات سكينة للأيام المزدحمة.</span>
                </div>
              </div>

              {/* Left Column (RTL second): Arched Illustration Card */}
              <div className="lg:col-span-6 order-2">
                <div className="relative mx-auto max-w-[520px] lg:mr-auto lg:ml-0 overflow-hidden rounded-t-[170px] sm:rounded-t-[230px] rounded-b-[28px] bg-[#E5EAE3]/70 dark:bg-[#212822] border border-[#2D4230]/6 dark:border-[#E8EAE6]/8">
                  <div className="pt-8 sm:pt-12 px-4 sm:px-8">
                    <HeroIllustration />
                  </div>

                  <div className="flex items-center justify-between gap-4 bg-[#FAF9F5]/95 dark:bg-[#1B211C]/95 border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 px-6 sm:px-7 py-4">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[13.5px]">
                      <span className="text-[#5F665E] dark:text-[#A9B2A8] font-normal">
                        ملاحظة اليوم
                      </span>
                      <span className="font-bold text-[#2D4230] dark:text-[#E8EAE6]">
                        ابدأ بما تقدر عليه.
                      </span>
                    </div>
                    <StarMark className="w-4 h-4 text-[#B88B68] dark:text-[#D8A971] shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Quiet Horizontal Ticker Strip */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#2D4230]/8 dark:border-[#E8EAE6]/10 rain:border-white/12 bg-[#EFECE5]/50 dark:bg-[#1B211C]/60 rain:bg-[#0d1811]/55 rain:backdrop-blur-md py-4"
        >
          <div className="calm-marquee flex items-center gap-8 text-[13px] text-[#5F665E] dark:text-[#9EA89D] rain:text-[#b3c2b6]">
            {marqueeItems.map((phrase, idx) => (
              <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{phrase}</span>
                <StarMark className="w-3 h-3 text-[#6E856B]/70 dark:text-[#9AB496]/70 rain:text-[#f4f8f2]/55 shrink-0" />
              </span>
            ))}
          </div>
        </div>

        {/* Section 01: Moments & Calm Grid */}
        <section id="articles" className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 sm:py-28 scroll-mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-[12.5px] font-medium text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6] mb-3 tabular-nums">
                ٠١ / من دفترنا
              </p>
              <h2
                className={`text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.015em] text-[#2D4230] dark:text-[#E8EAE6] rain:text-white ${
                  isRain ? 'font-amiri hero-glow-text' : ''
                }`}
              >
                لحظات{' '}
                <span className="text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6]">
                  وهدوء.
                </span>
              </h2>
            </div>

            <p className="text-[14px] leading-relaxed text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] max-w-[38ch]">
              مقالات قصيرة، لحظات بهجة خفيفة، وبطاقات سكينة؛ خذ منها ما يناسب قلبك الآن.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="تصفية البطاقات"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? isRain
                        ? 'filter-pill-active'
                        : 'bg-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:text-[#161A17]'
                      : 'bg-[#EFECE5]/70 dark:bg-[#202621] rain:bg-[#122117]/65 rain:border rain:border-white/14 text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white hover:bg-[#E5EAE3] dark:hover:bg-[#283129] rain:hover:bg-[#182c1f]/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            {savedIds.length > 0 && (
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'المحفوظة'}
                onClick={() => setSelectedCategory('المحفوظة')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'المحفوظة'
                    ? isRain
                      ? 'filter-pill-active'
                      : 'bg-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:text-[#161A17]'
                    : 'bg-[#EFECE5]/70 dark:bg-[#202621] rain:bg-[#122117]/65 rain:border rain:border-white/14 text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>المحفوظة</span>
                <span className="tabular-nums opacity-80">({savedIds.length})</span>
              </button>
            )}
          </div>

          {/* Responsive Cards Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rain-glass-card rounded-3xl border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 bg-[#EFECE5]/40 dark:bg-[#1E241F] px-6 py-16 text-center">
              <p className="text-base font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-white mb-2">
                لا توجد بطاقات محفوظة بعد.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('الكل')}
                className="text-sm text-[#6E856B] dark:text-[#9AB496] rain:text-[#f4f8f2] hover:underline cursor-pointer"
              >
                اعرض جميع البطاقات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredArticles.map((article) => {
                const isSaved = savedIds.includes(article.id);
                const isSerenity = article.filterGroup === 'سكينة';
                return (
                  <article
                    key={article.id}
                    className="rain-glass-card group flex flex-col overflow-hidden rounded-[22px] bg-[#FCFBF8] dark:bg-[#1E241F] border border-[#2D4230]/8 dark:border-[#E8EAE6]/10 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                    onClick={() => setActiveArticle(article)}
                  >
                    {/* Illustration slot */}
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden ${article.surfaceClass} rain:bg-[#122117]/75`}
                    >
                      <ArticleIllustration type={article.illustration} />
                      <span
                        className={`absolute top-3.5 right-3.5 rounded-lg px-2.5 py-1 text-[11.5px] font-medium backdrop-blur-xs ${
                          isSerenity
                            ? 'bg-[#FCFBF8]/92 dark:bg-[#1A201B]/90 rain:bg-[#070d09]/82 rain:border rain:border-white/15 text-[#2D4230] dark:text-[#D8A971] rain:text-[#f4f8f2]'
                            : 'bg-[#FCFBF8]/88 dark:bg-[#1A201B]/85 rain:bg-[#070d09]/76 rain:border rain:border-white/12 text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#e9efe4]'
                        }`}
                      >
                        {article.tag}
                      </span>
                    </div>

                    {/* Clean card body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6] mb-3">
                        <div className="flex items-center gap-1.5">
                          <span>{article.kicker}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#8ea193] tabular-nums">
                            {article.readTime}
                          </span>
                        </div>
                        {isSaved && (
                          <Bookmark
                            className="w-3.5 h-3.5 fill-current text-[#2D4230] dark:text-[#9AB496] rain:text-[#f4f8f2] shrink-0"
                            aria-label="محفوظ"
                          />
                        )}
                      </div>

                      <h3
                        className={`text-[17.5px] sm:text-[18.5px] font-bold leading-[1.45] text-[#2D4230] dark:text-[#E8EAE6] rain:text-white mb-2.5 group-hover:text-[#6E856B] dark:group-hover:text-[#9AB496] rain:group-hover:text-[#f4f8f2] transition-colors ${
                          isRain ? 'font-amiri text-[21px]' : ''
                        }`}
                      >
                        {article.title}
                      </h3>

                      <p className="text-[13.5px] leading-[1.75] text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] mb-5">
                        {article.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-[#2D4230]/7 dark:border-[#E8EAE6]/8 rain:border-white/12 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#f4f8f2] group-hover:text-[#6E856B] dark:group-hover:text-[#9AB496] transition-colors">
                          <span>اقرأ المزيد</span>
                          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Featured Reflection Strip («ملاحظة الطريق») */}
        <section id="quote" className="mx-auto max-w-[1200px] px-5 sm:px-8 pb-20 sm:pb-24">
          <div className="rain-glass-card rounded-[26px] bg-[#EFECE5]/75 dark:bg-[#1D231E] border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-[66ch]">
              {isRain ? (
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#e05252] signal-dot animate-pulse-slow"
                />
              ) : (
                <StarMark className="w-5 h-5 text-[#B88B68] dark:text-[#D8A971] shrink-0 mt-1" />
              )}
              <div>
                <p className="text-[12px] font-medium text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6] mb-2">
                  {currentRoadNote.tag}
                </p>
                <p
                  className={`text-[18px] sm:text-[21px] font-medium leading-[1.65] text-[#2D4230] dark:text-[#E8EAE6] rain:text-white ${
                    isRain ? 'font-amiri sm:text-[25px]' : ''
                  }`}
                >
                  «{currentRoadNote.text}»
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={nextRoadNote}
              className="inline-flex items-center gap-2 self-start md:self-center rounded-xl border border-[#2D4230]/16 dark:border-[#E8EAE6]/16 rain:border-white/20 px-4 py-2 text-[13px] font-medium text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#e9efe4] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white hover:bg-white/60 dark:hover:bg-[#263027] rain:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تأمل آخر</span>
            </button>
          </div>
        </section>

        {/* Section 02: Daily Habit Spotlight */}
        <section
          id="habit"
          className="border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 rain:border-white/12 bg-[#EFECE5]/45 dark:bg-[#1B211C]/65 rain:bg-[#0d1811]/45 rain:backdrop-blur-md scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 sm:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Right Column: Habit Text & Action */}
              <div className="lg:col-span-6 lg:pl-8">
                <p className="text-[12.5px] font-medium text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6] mb-3 tabular-nums">
                  ٠٢ / لمحة على مَهل
                </p>

                <h2
                  className={`text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.18] tracking-[-0.015em] text-[#2D4230] dark:text-[#E8EAE6] rain:text-white ${
                    isRain ? 'font-amiri hero-glow-text' : ''
                  }`}
                >
                  <span className="block">عادة اليوم:</span>
                  <span className="block text-[#6E856B] dark:text-[#9AB496] rain:text-[#b3c2b6] mt-1">
                    {currentHabit.title}
                  </span>
                </h2>

                <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#5F665E] dark:text-[#B1BAB0] rain:text-[#b3c2b6] max-w-[44ch]">
                  {currentHabit.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={toggleTodayHabit}
                    aria-pressed={isTodayHabitDone}
                    className={`inline-flex items-center gap-2.5 rounded-2xl px-6 py-3 text-[14px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      isTodayHabitDone
                        ? 'bg-[#2D4230] border-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:border-[#9AB496] dark:text-[#161A17] rain:bg-[#f4f8f2]/20 rain:border-[#f4f8f2]/55 rain:text-white'
                        : 'bg-transparent border-[#2D4230]/25 dark:border-[#E8EAE6]/25 rain:border-white/22 text-[#2D4230] dark:text-[#E8EAE6] rain:text-white hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] rain:hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                        isTodayHabitDone
                          ? 'border-current bg-white/15'
                          : 'border-[#2D4230]/35 dark:border-[#E8EAE6]/35 rain:border-white/35'
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${isTodayHabitDone ? 'opacity-100' : 'opacity-45'}`}
                        strokeWidth={2.4}
                      />
                    </span>
                    <span>{isTodayHabitDone ? 'أنجزتها اليوم — أحسنت' : 'أنجزتها اليوم'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextHabit}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>فكرة أخرى</span>
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px] text-[#5F665E] dark:text-[#98A397] rain:text-[#b3c2b6]">
                  <span>يتذكّر الموقع اختيارك على هذا الجهاز فقط.</span>
                  {completedDaysCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6E856B] dark:text-[#9AB496] rain:text-[#f4f8f2] tabular-nums">
                        {completedDaysCount === 1
                          ? 'أنجزت يوماً واحداً بهدوء'
                          : `أنجزت ${completedDaysCount} أيام بهدوء`}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Left Column: Arched Console Illustration */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[460px] lg:mr-auto lg:ml-0 flex flex-col items-center">
                  <div className="rain-glass-card w-full overflow-hidden rounded-t-[200px] rounded-b-[26px] bg-[#E5EAE3]/65 dark:bg-[#212822] border border-[#2D4230]/6 dark:border-[#E8EAE6]/8 pt-8 px-6">
                    <HabitIllustration />
                  </div>
                  <p className="mt-4 text-[13px] text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] text-center">
                    {currentHabit.quote}
                    <span className="mx-2 opacity-50">·</span>
                    <span className="tabular-nums">{currentHabit.duration}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Forest Green Callout Banner */}
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-24">
          <div className="rain-glass-card rounded-[28px] bg-[#2D4230] dark:bg-[#223024] text-[#F7F6F2] px-7 sm:px-12 lg:px-14 py-12 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-transparent dark:border-[#E8EAE6]/8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#F7F6F2]/25 text-xl font-bold text-[#F7F6F2]"
              >
                م
              </div>
              <div>
                <p className="text-[12.5px] text-[#C8D4C6] rain:text-[#b3c2b6] mb-2">
                  رسالة قصيرة، بلا إلحاح
                </p>
                <h2
                  className={`text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-snug text-[#F7F6F2] ${
                    isRain ? 'font-amiri hero-glow-text' : ''
                  }`}
                >
                  خذ فكرة صغيرة معك.
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-[#CFD9CD] rain:text-[#b3c2b6] max-w-[50ch]">
                  ما في تسجيل أو بريد إلكتروني — فقط احفظ الموقع وارجع متى ما احتجت.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('الكل');
                scrollToSection('articles');
              }}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#F7F6F2] rain:bg-white/16 rain:border rain:border-white/40 text-[#2D4230] rain:text-white px-7 py-3.5 text-[14px] font-semibold hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>ابدأ القراءة</span>
              <ArrowDownLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </section>
      </main>

      {/* Calm Footer */}
      <footer className="relative z-10 border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 rain:border-white/12 bg-[#FCFBF8]/60 dark:bg-[#141815] rain:bg-[#070d09]/75 rain:backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E5EAE3] dark:bg-[#263027] rain:bg-[#122117] rain:border rain:border-white/20 text-[#2D4230] dark:text-[#9AB496] rain:text-[#f4f8f2] text-xs font-bold">
                  م
                </span>
                <span
                  className={`font-bold text-[#2D4230] dark:text-[#E8EAE6] rain:text-white ${
                    isRain ? 'font-amiri text-xl brand-glow' : 'text-[17px]'
                  }`}
                >
                  {isRain ? 'على مَهْل' : 'على مَهل'}
                </span>
              </div>
              <span className="text-[13px] text-[#5F665E] dark:text-[#9FA89E] rain:text-[#b3c2b6]">
                طريق أهدأ، وخطوة بقدرك.
              </span>
            </div>

            <nav
              aria-label="روابط التذييل"
              className="flex items-center gap-6 text-[13px] text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6]"
            >
              <button
                type="button"
                onClick={() => setInfoModal('about')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors cursor-pointer"
              >
                من نحن
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('privacy')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors cursor-pointer"
              >
                الخصوصية
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('contact')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-white transition-colors cursor-pointer"
              >
                تواصل
              </button>
            </nav>

            <p className="text-[12.5px] text-[#5F665E] dark:text-[#8E998D] rain:text-[#8ea193] tabular-nums">
              © 2026 على مَهل
            </p>
          </div>

          <div className="pt-5 border-t border-[#2D4230]/6 dark:border-[#E8EAE6]/8 rain:border-white/10">
            <p className="text-[12px] text-[#7B8279] dark:text-[#7D877C] rain:text-[#8ea193]">
              محتوى أصلي، كُتب باختصار.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        isSaved={activeArticle ? savedIds.includes(activeArticle.id) : false}
        onToggleSave={toggleSaveArticle}
        checkedSteps={checkedSteps}
        onToggleStep={toggleStep}
        onSelectArticle={(article) => setActiveArticle(article)}
        allArticles={ARTICLES}
      />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
