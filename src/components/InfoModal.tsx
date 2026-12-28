import {useEffect} from 'react';
import {X} from 'lucide-react';
import {StarMark} from './Illustrations';

export type InfoModalType = 'about' | 'privacy' | 'contact' | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

const INFO_CONTENT: Record<Exclude<InfoModalType, null>, {title: string; lead: string; paragraphs: string[]}> = {
  about: {
    title: 'عن على مَهل',
    lead: 'مساحة عربية هادئة تُكتب بلغة بسيطة وأفكار قصيرة تُقرأ في دقيقتين.',
    paragraphs: [
      'وُلدت فكرة «على مَهل» من شعور بسيط بأن معظم نصائح التنظيم تطلب منا تغيير كل شيء دفعة واحدة. هنا نقترح العكس تماماً: خطوة صغيرة واضحة، تُنفذ بما هو متاح لديك الآن.',
      'لا جداول مزدحمة ولا إشعارات يومية. يمكنك تصفّح الأفكار متى احتجت، ووضع علامة على الخطوات التي تناسبك، ثم إغلاق الصفحة ببال أهدأ.',
    ],
  },
  privacy: {
    title: 'الخصوصية',
    lead: 'كل اختيار تقوم به يبقى على جهازك فقط.',
    paragraphs: [
      'لا يتطلب الموقع تسجيل دخول أو بريداً إلكترونياً أو أي بيانات شخصية. تفضيل الوضع الداكن، والمقالات المحفوظة، وعادة اليوم تُخزّن محلياً في متصفحك (Local Storage) فقط.',
      'يمكنك مسح هذه الاختيارات في أي وقت من إعدادات متصفحك من دون أن يتأثر أي شيء آخر.',
    ],
  },
  contact: {
    title: 'تواصل معنا',
    lead: 'يسعدنا سماع ملاحظة قصيرة أو فكرة مقال تحب أن تقرأها هنا.',
    paragraphs: [
      'إن كانت لديك فكرة عملية جربتها وساعدتك على تخفيف ازدحام يومك، أو اقتراح لتحسين تجربة القراءة، يمكنك مراسلتنا عبر البريد: hello@ala-mahl.example',
      'نقرأ الرسائل على مهل، ونرد متى سنحت الفرصة.',
    ],
  },
};

export function InfoModal({type, onClose}: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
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
  }, [type, onClose]);

  if (!type) return null;
  const content = INFO_CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel w-full max-w-lg rounded-[26px] bg-[#F7F6F2] dark:bg-[#1A201B] rain:bg-[#0d1811]/95 rain:backdrop-blur-xl text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#e9efe4] border border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-white/18 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5EAE3] dark:bg-[#263027] rain:bg-[#212B26] text-[#2D4230] dark:text-[#9AB496] rain:text-[#6F8A78] text-sm font-bold">
              م
            </span>
            <h2 id="info-modal-title" className="text-xl font-bold">
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#2D4230]/15 dark:border-[#E8EAE6]/15 rain:border-[#2A352F] hover:bg-[#E5EAE3]/70 dark:hover:bg-[#263027] rain:hover:bg-[#212B26] transition-colors cursor-pointer"
            aria-label="إغلاق النافذة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-base font-medium leading-relaxed text-[#2D4230] dark:text-[#E8EAE6] rain:text-[#E5EAE7] mb-4">
          {content.lead}
        </p>

        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.85] text-[#5F665E] dark:text-[#B4BDB3] rain:text-[#9AA59F]">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-7 pt-5 border-t border-[#2D4230]/10 dark:border-[#E8EAE6]/10 rain:border-[#2A352F] flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-xs text-[#6E856B] dark:text-[#9AB496] rain:text-[#D9A76A]">
            <StarMark className="w-3.5 h-3.5" />
            <span>بلا ضغط الكمال</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#2D4230] dark:bg-[#9AB496] rain:bg-[#6F8A78] text-[#F7F6F2] dark:text-[#161A17] rain:text-[#121815] px-5 py-2 text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            حسناً
          </button>
        </div>
      </div>
    </div>
  );
}
