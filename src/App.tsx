import {useEffect, useMemo, useState} from 'react';
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowLeft,
  Bookmark,
  Check,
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
  type Article,
  type ArticleCategory,
} from './data/articles';
import {
  ArticleIllustration,
  HabitIllustration,
  HeroIllustration,
  StarMark,
} from './components/Illustrations';
import {ArticleModal} from './components/ArticleModal';
import {InfoModal, type InfoModalType} from './components/InfoModal';

const STORAGE_KEYS = {
  theme: 'ala-mahl-theme',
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

const FILTER_CATEGORIES: ArticleCategory[] = [
  'الكل',
  'نسمة خفيفة',
  'حنين لطيف',
  'ملاذ سريع',
  'ابتسامة عابرة',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'المحفوظة'>('الكل');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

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

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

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

  const toggleTheme = () => setIsDark((prev) => !prev);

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

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F7F6F2] dark:bg-[#161A17] text-[#2D4230] dark:text-[#E8EAE6] transition-colors duration-200"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/92 dark:bg-[#161A17]/92 backdrop-blur-md border-b border-[#2D4230]/8 dark:border-[#E8EAE6]/10">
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
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5EAE3] dark:bg-[#263027] text-[#2D4230] dark:text-[#9AB496] text-sm font-bold transition-colors group-hover:bg-[#DCE4D9] dark:group-hover:bg-[#2F3B30]">
              م
            </span>
            <span className="text-[19px] font-bold tracking-tight text-[#2D4230] dark:text-[#E8EAE6]">
              على مَهل
            </span>
          </a>

          {/* Center Zone: Desktop nav + Theme toggle */}
          <div className="flex items-center gap-5 lg:gap-7">
            <nav
              aria-label="التنقل الرئيسي"
              className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[#5F665E] dark:text-[#A9B2A8]"
            >
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="text-[#2D4230] dark:text-[#E8EAE6] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
              >
                الرئيسية
              </a>
              <a
                href="#articles"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('articles');
                }}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors whitespace-nowrap shrink-0"
              >
                المقالات
              </a>
              <a
                href="#habit"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('habit');
                }}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors whitespace-nowrap shrink-0"
              >
                عادة اليوم
              </a>
              <button
                type="button"
                onClick={() => setInfoModal('about')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                عن الموقع
              </button>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
              title={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2D4230]/14 dark:border-[#E8EAE6]/16 bg-white/60 dark:bg-[#202621] px-3 py-1.5 text-xs font-medium text-[#2D4230] dark:text-[#E8EAE6] hover:bg-[#E5EAE3]/75 dark:hover:bg-[#2A332B] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D8A971]" strokeWidth={1.8} />
                  <span className="hidden sm:inline">فاتح</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#2D4230]" strokeWidth={1.8} />
                  <span className="hidden sm:inline">داكن</span>
                </>
              )}
            </button>
          </div>

          {/* Left Zone: Outlined CTA + Mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('articles')}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-[#2D4230]/20 dark:border-[#E8EAE6]/20 px-4 py-2 text-[13px] font-medium text-[#2D4230] dark:text-[#E8EAE6] hover:bg-[#2D4230] hover:text-[#F7F6F2] hover:border-[#2D4230] dark:hover:bg-[#E8EAE6] dark:hover:text-[#161A17] dark:hover:border-[#E8EAE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>ابدأ من هنا</span>
              <ArrowDownLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2D4230]/14 dark:border-[#E8EAE6]/16 text-[#2D4230] dark:text-[#E8EAE6] hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Calm mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 bg-[#F7F6F2] dark:bg-[#161A17] px-5 py-5 space-y-4">
            <nav className="flex flex-col gap-3 text-base font-medium text-[#2D4230] dark:text-[#E8EAE6]">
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
                المقالات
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
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#2D4230]/22 dark:border-[#E8EAE6]/22 py-2.5 text-sm font-medium text-[#2D4230] dark:text-[#E8EAE6] cursor-pointer"
            >
              <span>ابدأ من هنا</span>
              <ArrowDownLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Right Column (RTL first): Typography & CTAs */}
            <div className="lg:col-span-6 lg:pl-6 order-1">
              {/* Eyebrow with short horizontal line */}
              <div className="flex items-center gap-3 mb-7 sm:mb-8">
                <span
                  className="inline-block h-[1px] w-7 bg-[#6E856B]/70 dark:bg-[#9AB496]/70"
                  aria-hidden="true"
                />
                <span className="text-[13px] text-[#5F665E] dark:text-[#A9B2A8]">
                  مساحة صغيرة ليوم أهدأ
                </span>
              </div>

              {/* Bold two-line Arabic hero headline */}
              <h1 className="text-[clamp(2.8rem,6.4vw,4.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#2D4230] dark:text-[#E8EAE6] [text-wrap:balance]">
                <span className="block">مو لازم تغيّر</span>
                <span className="block mt-1">
                  كل شيء{' '}
                  <span className="text-[#6E856B] dark:text-[#9AB496]">اليوم.</span>
                </span>
              </h1>

              {/* Calm subtitle */}
              <p className="mt-7 text-[15.5px] sm:text-[17px] leading-[1.85] text-[#5F665E] dark:text-[#B1BAB0] max-w-[42ch]">
                أفكار بسيطة لتنظيم يومك وبيتك، من دون ضغط الكمال. اختر خطوة صغيرة تناسبك،
                وخذها على مَهل.
              </p>

              {/* CTA Row */}
              <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
                <button
                  type="button"
                  onClick={() => scrollToSection('articles')}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#2D4230] dark:bg-[#9AB496] text-[#F7F6F2] dark:text-[#161A17] px-7 py-3.5 text-[14.5px] font-medium hover:opacity-90 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>تصفّح الأفكار</span>
                  <ArrowDownLeft className="w-4 h-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('habit')}
                  className="inline-flex items-center gap-2 py-2 text-[14.5px] font-medium text-[#2D4230] dark:text-[#E8EAE6] hover:text-[#6E856B] dark:hover:text-[#9AB496] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>جرّب عادة اليوم</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={1.8} />
                </button>
              </div>

              {/* Quiet note below buttons */}
              <div className="mt-8 pt-6 border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 flex items-center gap-2.5 text-[13px] text-[#5F665E] dark:text-[#9EA89D]">
                <StarMark className="w-3.5 h-3.5 text-[#6E856B] dark:text-[#9AB496] shrink-0" />
                <span>قراءة خفيفة، وأفكار قابلة للتطبيق.</span>
              </div>
            </div>

            {/* Left Column (RTL second): Arched Minimalist Illustration Card */}
            <div className="lg:col-span-6 order-2">
              <div className="relative mx-auto max-w-[520px] lg:mr-auto lg:ml-0 overflow-hidden rounded-t-[170px] sm:rounded-t-[230px] rounded-b-[28px] bg-[#E5EAE3]/70 dark:bg-[#212822] border border-[#2D4230]/6 dark:border-[#E8EAE6]/8">
                <div className="pt-8 sm:pt-12 px-4 sm:px-8">
                  <HeroIllustration />
                </div>

                {/* Bottom creamy note bar */}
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

        {/* Quiet Horizontal Ticker Strip */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#2D4230]/8 dark:border-[#E8EAE6]/10 bg-[#EFECE5]/50 dark:bg-[#1B211C]/60 py-4"
        >
          <div className="calm-marquee flex items-center gap-8 text-[13px] text-[#5F665E] dark:text-[#9EA89D]">
            {marqueeItems.map((phrase, idx) => (
              <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{phrase}</span>
                <StarMark className="w-3 h-3 text-[#6E856B]/70 dark:text-[#9AB496]/70 shrink-0" />
              </span>
            ))}
          </div>
        </div>

        {/* Section 01: Editorial Articles Grid */}
        <section id="articles" className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 sm:py-28 scroll-mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-[12.5px] font-medium text-[#6E856B] dark:text-[#9AB496] mb-3 tabular-nums">
                ٠١ / من دفترنا
              </p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.015em] text-[#2D4230] dark:text-[#E8EAE6]">
                أفكار تنفع{' '}
                <span className="text-[#6E856B] dark:text-[#9AB496]">اليوم.</span>
              </h2>
            </div>

            <p className="text-[14px] leading-relaxed text-[#5F665E] dark:text-[#A9B2A8] max-w-[34ch]">
              دليل قصير وواضح؛ خذ منه ما يناسبك واترك الباقي.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="تصفية المقالات"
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
                      ? 'bg-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:text-[#161A17]'
                      : 'bg-[#EFECE5]/70 dark:bg-[#202621] text-[#5F665E] dark:text-[#A9B2A8] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] hover:bg-[#E5EAE3] dark:hover:bg-[#283129]'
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
                    ? 'bg-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:text-[#161A17]'
                    : 'bg-[#EFECE5]/70 dark:bg-[#202621] text-[#5F665E] dark:text-[#A9B2A8] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] hover:bg-[#E5EAE3] dark:hover:bg-[#283129]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>المحفوظة</span>
                <span className="tabular-nums opacity-80">({savedIds.length})</span>
              </button>
            )}
          </div>

          {/* 3x3 Editorial Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 bg-[#EFECE5]/40 dark:bg-[#1E241F] px-6 py-16 text-center">
              <p className="text-base font-medium text-[#2D4230] dark:text-[#E8EAE6] mb-2">
                لا توجد مقالات محفوظة بعد.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('الكل')}
                className="text-sm text-[#6E856B] dark:text-[#9AB496] hover:underline cursor-pointer"
              >
                اعرض جميع الأفكار
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredArticles.map((article) => {
                const isSaved = savedIds.includes(article.id);
                return (
                  <article
                    key={article.id}
                    className="group flex flex-col overflow-hidden rounded-[22px] bg-[#FCFBF8] dark:bg-[#1E241F] border border-[#2D4230]/8 dark:border-[#E8EAE6]/10 transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                    onClick={() => setActiveArticle(article)}
                  >
                    {/* Illustration slot */}
                    <div className={`relative aspect-[16/10] w-full overflow-hidden ${article.surfaceClass}`}>
                      <ArticleIllustration type={article.illustration} />
                      <span className="absolute top-3.5 right-3.5 rounded-lg bg-[#FCFBF8]/88 dark:bg-[#1A201B]/85 px-2.5 py-1 text-[11.5px] font-medium text-[#2D4230] dark:text-[#E8EAE6] backdrop-blur-xs">
                        {article.tag}
                      </span>
                    </div>

                    {/* Clean card body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Unboxed quiet metadata */}
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#6E856B] dark:text-[#9AB496] mb-3">
                        <div className="flex items-center gap-1.5">
                          <span>{article.kicker}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#5F665E] dark:text-[#A9B2A8] tabular-nums">
                            {article.readTime}
                          </span>
                        </div>
                        {isSaved && (
                          <Bookmark
                            className="w-3.5 h-3.5 fill-current text-[#2D4230] dark:text-[#9AB496] shrink-0"
                            aria-label="محفوظ"
                          />
                        )}
                      </div>

                      <h3 className="text-[17.5px] sm:text-[18.5px] font-bold leading-[1.45] text-[#2D4230] dark:text-[#E8EAE6] mb-2.5 group-hover:text-[#6E856B] dark:group-hover:text-[#9AB496] transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-[13.5px] leading-[1.75] text-[#5F665E] dark:text-[#A9B2A8] mb-5">
                        {article.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-[#2D4230]/7 dark:border-[#E8EAE6]/8 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2D4230] dark:text-[#E8EAE6] group-hover:text-[#6E856B] dark:group-hover:text-[#9AB496] transition-colors">
                          <span>اقرأ المقال</span>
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

        {/* Section 02: Daily Habit Spotlight */}
        <section
          id="habit"
          className="border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 bg-[#EFECE5]/45 dark:bg-[#1B211C]/65 scroll-mt-16"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-20 sm:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Right Column: Habit Text & Action */}
              <div className="lg:col-span-6 lg:pl-8">
                <p className="text-[12.5px] font-medium text-[#6E856B] dark:text-[#9AB496] mb-3 tabular-nums">
                  ٠٢ / لمحة على مَهل
                </p>

                <h2 className="text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.18] tracking-[-0.015em] text-[#2D4230] dark:text-[#E8EAE6]">
                  <span className="block">عادة اليوم:</span>
                  <span className="block text-[#6E856B] dark:text-[#9AB496] mt-1">
                    {currentHabit.title}
                  </span>
                </h2>

                <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#5F665E] dark:text-[#B1BAB0] max-w-[44ch]">
                  {currentHabit.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={toggleTodayHabit}
                    aria-pressed={isTodayHabitDone}
                    className={`inline-flex items-center gap-2.5 rounded-2xl px-6 py-3 text-[14px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      isTodayHabitDone
                        ? 'bg-[#2D4230] border-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:border-[#9AB496] dark:text-[#161A17]'
                        : 'bg-transparent border-[#2D4230]/25 dark:border-[#E8EAE6]/25 text-[#2D4230] dark:text-[#E8EAE6] hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                        isTodayHabitDone
                          ? 'border-current bg-white/15'
                          : 'border-[#2D4230]/35 dark:border-[#E8EAE6]/35'
                      }`}
                    >
                      <Check className={`w-3 h-3 ${isTodayHabitDone ? 'opacity-100' : 'opacity-45'}`} strokeWidth={2.4} />
                    </span>
                    <span>{isTodayHabitDone ? 'أنجزتها اليوم — أحسنت' : 'أنجزتها اليوم'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextHabit}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#5F665E] dark:text-[#A9B2A8] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>فكرة أخرى</span>
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px] text-[#5F665E] dark:text-[#98A397]">
                  <span>يتذكّر الموقع اختيارك على هذا الجهاز فقط.</span>
                  {completedDaysCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6E856B] dark:text-[#9AB496] tabular-nums">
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
                  <div className="w-full overflow-hidden rounded-t-[200px] rounded-b-[26px] bg-[#E5EAE3]/65 dark:bg-[#212822] border border-[#2D4230]/6 dark:border-[#E8EAE6]/8 pt-8 px-6">
                    <HabitIllustration />
                  </div>
                  <p className="mt-4 text-[13px] text-[#5F665E] dark:text-[#A9B2A8] text-center">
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
          <div className="rounded-[28px] bg-[#2D4230] dark:bg-[#223024] text-[#F7F6F2] px-7 sm:px-12 lg:px-14 py-12 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-transparent dark:border-[#E8EAE6]/8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#F7F6F2]/25 text-xl font-bold text-[#F7F6F2]"
              >
                م
              </div>
              <div>
                <p className="text-[12.5px] text-[#C8D4C6] mb-2">
                  رسالة قصيرة، بلا إلحاح
                </p>
                <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-snug text-[#F7F6F2]">
                  خذ فكرة صغيرة معك.
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-relaxed text-[#CFD9CD] max-w-[50ch]">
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
              className="inline-flex items-center gap-2.5 rounded-2xl bg-[#F7F6F2] text-[#2D4230] px-7 py-3.5 text-[14px] font-medium hover:bg-[#EAE7DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>تصفّح المقالات</span>
              <ArrowDownLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </section>
      </main>

      {/* Calm Footer */}
      <footer className="border-t border-[#2D4230]/8 dark:border-[#E8EAE6]/10 bg-[#FCFBF8]/60 dark:bg-[#141815]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E5EAE3] dark:bg-[#263027] text-[#2D4230] dark:text-[#9AB496] text-xs font-bold">
                  م
                </span>
                <span className="text-[17px] font-bold text-[#2D4230] dark:text-[#E8EAE6]">
                  على مَهل
                </span>
              </div>
              <span className="text-[13px] text-[#5F665E] dark:text-[#9FA89E]">
                أفكار صغيرة لحياة يومية أخف.
              </span>
            </div>

            <nav aria-label="روابط التذييل" className="flex items-center gap-6 text-[13px] text-[#5F665E] dark:text-[#A9B2A8]">
              <button
                type="button"
                onClick={() => setInfoModal('about')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors cursor-pointer"
              >
                من نحن
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('privacy')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors cursor-pointer"
              >
                الخصوصية
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('contact')}
                className="hover:text-[#2D4230] dark:hover:text-[#E8EAE6] transition-colors cursor-pointer"
              >
                تواصل
              </button>
            </nav>

            <p className="text-[12.5px] text-[#5F665E] dark:text-[#8E998D] tabular-nums">
              © 2026 على مَهل
            </p>
          </div>

          <div className="pt-5 border-t border-[#2D4230]/6 dark:border-[#E8EAE6]/8">
            <p className="text-[12px] text-[#7B8279] dark:text-[#7D877C]">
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
