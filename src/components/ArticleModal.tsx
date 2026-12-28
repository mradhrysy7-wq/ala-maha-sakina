import {useEffect} from 'react';
import {Bookmark, Check, ArrowRight, ArrowLeft, X} from 'lucide-react';
import type {Article} from '../data/articles';
import {ArticleIllustration, StarMark} from './Illustrations';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  checkedSteps: Record<string, boolean>;
  onToggleStep: (articleId: string, stepIndex: number) => void;
  onSelectArticle: (article: Article) => void;
  allArticles: Article[];
}

export function ArticleModal({
  article,
  onClose,
  isSaved,
  onToggleSave,
  checkedSteps,
  onToggleStep,
  onSelectArticle,
  allArticles,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  const currentIdx = allArticles.findIndex((item) => item.id === article.id);
  const prevArticle = currentIdx > 0 ? allArticles[currentIdx - 1] : null;
  const nextArticle = currentIdx < allArticles.length - 1 ? allArticles[currentIdx + 1] : null;
  const completedCount = article.steps.filter(
    (_, idx) => checkedSteps[`${article.id}:${idx}`]
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#F7F6F2] dark:bg-[#1A201B] rain:bg-[#0d1811]/95 rain:backdrop-blur-xl text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#e9efe4] border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-white/18 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top controls bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F6F2]/92 dark:bg-[#1A201B]/92 rain:bg-[#070d09]/85 backdrop-blur-md border-b border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-white/12">
          <div className="flex items-center gap-2 text-xs text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#b3c2b6] whitespace-nowrap">
            <span>{article.kicker}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.readTime}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:text-[#161A17] rain:bg-[#6F8A78] rain:text-[#121815]'
                  : 'border border-[#2D4230]/18 dark:border-[#E8EAE6]/18 rain:border-[#2A352F] text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7] hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] rain:hover:bg-[#212B26]'
              }`}
              aria-pressed={isSaved}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'محفوظ' : 'حفظ'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#2D4230]/15 dark:border-[#E8EAE6]/15 rain:border-[#2A352F] text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7] hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] rain:hover:bg-[#212B26] transition-colors cursor-pointer"
              aria-label="إغلاق المقال"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Illustration header */}
        <div className={`w-full aspect-[16/9] max-h-60 overflow-hidden ${article.surfaceClass}`}>
          <ArticleIllustration type={article.illustration} />
        </div>

        {/* Reading content */}
        <div className="px-6 sm:px-10 py-8 sm:py-10">
          <div className="flex items-center gap-2 text-xs text-[#6E856B] dark:text-[#9AB496] rain:text-[#D9A76A] font-medium mb-3">
            <span>{article.tag}</span>
          </div>

          <h2
            id="article-modal-title"
            className="text-2xl sm:text-3xl font-bold leading-snug text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7] mb-5"
          >
            {article.title}
          </h2>

          {article.quote && (
            <blockquote className="mb-6 rounded-2xl border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-[#2A352F] bg-[#EFECE5]/65 dark:bg-[#222923] rain:bg-[#1B231F] px-5 py-4 text-center text-[17px] font-medium leading-[1.9] text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7]">
              {article.quote}
            </blockquote>
          )}

          <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.9] text-[#4C554C] dark:text-[#C8CFC7] rain:text-[#B9C2BD] max-w-[65ch]">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Interactive gentle steps */}
          <div className="mt-9 pt-7 border-t border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-[#2A352F]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base font-bold text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7]">
                ثلاث خطوات خفيفة للبدء
              </h3>
              <span className="text-xs text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#9AA59F] tabular-nums whitespace-nowrap">
                {completedCount} من {article.steps.length}
              </span>
            </div>

            <ul className="space-y-2.5">
              {article.steps.map((step, idx) => {
                const key = `${article.id}:${idx}`;
                const checked = Boolean(checkedSteps[key]);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => onToggleStep(article.id, idx)}
                      className={`w-full flex items-start gap-3 rounded-2xl p-3.5 text-right transition-colors cursor-pointer border ${
                        checked
                          ? 'bg-[#E5EAE3]/85 dark:bg-[#263027] rain:bg-[#212B26] border-[#6E856B]/30 dark:border-[#9AB496]/30 rain:border-[#6F8A78]/45'
                          : 'bg-white/65 dark:bg-[#202621] rain:bg-[#1B231F] border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-[#2A352F] hover:border-[#6E856B]/35 rain:hover:border-[#6F8A78]/50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? 'bg-[#2D4230] border-[#2D4230] text-[#F7F6F2] dark:bg-[#9AB496] dark:border-[#9AB496] dark:text-[#161A17] rain:bg-[#6F8A78] rain:border-[#6F8A78] rain:text-[#121815]'
                            : 'border-[#2D4230]/30 dark:border-[#E8EAE6]/30 rain:border-[#9AA59F]/40'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                      <span
                        className={`text-sm leading-relaxed transition-colors ${
                          checked
                            ? 'line-through text-[#5F665E] dark:text-[#98A397] rain:text-[#78847D]'
                            : 'text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7]'
                        }`}
                      >
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Closing calm note */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#E5EAE3]/60 dark:bg-[#222A23] rain:bg-[#1B231F] rain:border rain:border-[#2A352F] px-5 py-4">
            <StarMark className="w-4 h-4 text-[#6E856B] dark:text-[#9AB496] rain:text-[#D9A76A] shrink-0 mt-1" />
            <p className="text-sm leading-relaxed text-[#2D4230] dark:text-[#DFE5DE] rain:text-[#DCE3DF]">
              {article.closing}
            </p>
          </div>

          {/* Next / Prev article navigation */}
          <div className="mt-8 pt-6 border-t border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-[#2A352F] flex items-center justify-between gap-4">
            {prevArticle ? (
              <button
                type="button"
                onClick={() => onSelectArticle(prevArticle)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5F665E] dark:text-[#A9B2A8] rain:text-[#9AA59F] hover:text-[#2D4230] dark:hover:text-[#E8EAE6] rain:hover:text-[#E5EAE7] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span>المقال السابق</span>
              </button>
            ) : (
              <span />
            )}

            {nextArticle ? (
              <button
                type="button"
                onClick={() => onSelectArticle(nextArticle)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7] hover:text-[#6E856B] dark:hover:text-[#9AB496] rain:hover:text-[#D9A76A] transition-colors cursor-pointer"
              >
                <span>المقال التالي</span>
                <ArrowLeft className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <span />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
