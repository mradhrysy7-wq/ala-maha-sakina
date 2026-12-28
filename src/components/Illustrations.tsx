import type {Article} from '../data/articles';

export function StarMark({className = 'w-3.5 h-3.5'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
    </svg>
  );
}

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 400"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="رسمة توضيحية هادئة لنافذة مقوسة وشمس مشمشية دافئة وطاولة خشبية عليها كوب قهوة وكتابان ونبتة صغيرة"
    >
      {/* Subtle circular ambient shape */}
      <circle cx="290" cy="180" r="145" fill="var(--apricot)" opacity="0.16" />

      {/* Warm large sun */}
      <circle cx="296" cy="158" r="88" fill="var(--apricot)" />

      {/* Arched minimalist sage window */}
      <g>
        <path
          d="M72 325 V148 A92 92 0 0 1 256 148 V325 Z"
          fill="#9EB29C"
          className="dark:opacity-75"
        />
        <path
          d="M84 318 V148 A80 80 0 0 1 244 148 V318 Z"
          fill="#C5D3C2"
          className="dark:fill-[#495A48]"
        />
        <rect x="160" y="64" width="8" height="254" fill="#E5EAE3" className="dark:fill-[#2B352C]" />
        <rect x="82" y="188" width="164" height="8" fill="#E5EAE3" className="dark:fill-[#2B352C]" />
        <rect x="82" y="266" width="164" height="8" fill="#E5EAE3" className="dark:fill-[#2B352C]" />
        <rect x="60" y="318" width="208" height="10" rx="4" fill="#E8E4DA" className="dark:fill-[#2D352E]" />
      </g>

      {/* Soft sun reflection on window pane */}
      <path
        d="M168 95 A80 80 0 0 1 240 165 V188 H168 Z"
        fill="var(--apricot)"
        opacity="0.22"
      />

      {/* Wooden table top & base */}
      <g>
        <rect x="80" y="316" width="320" height="16" rx="5" fill="var(--wood)" />
        <rect x="116" y="332" width="14" height="68" fill="#5A4636" className="dark:fill-[#544436]" />
        <rect x="350" y="332" width="14" height="68" fill="#5A4636" className="dark:fill-[#544436]" />
        <rect x="130" y="332" width="220" height="10" fill="var(--clay)" opacity="0.45" />
      </g>

      {/* Stacked books on left of table */}
      <g>
        <rect x="112" y="295" width="96" height="21" rx="4" fill="var(--clay)" />
        <rect x="118" y="301" width="84" height="9" rx="2" fill="#E8E4DA" opacity="0.85" className="dark:fill-[#CFCAC0]" />
        <rect x="122" y="276" width="80" height="19" rx="4" fill="#6E856B" />
        <rect x="128" y="281" width="68" height="8" rx="2" fill="#E5EAE3" opacity="0.8" className="dark:fill-[#C8D0C6]" />
      </g>

      {/* Minimal coffee cup + gentle steam */}
      <g>
        <path
          d="M250 250 C246 240, 256 234, 252 222"
          fill="none"
          stroke="var(--ink-subtle)"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M266 254 C262 244, 272 238, 268 226"
          fill="none"
          stroke="var(--ink-subtle)"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M279 278 C293 278, 293 298, 279 298"
          fill="none"
          stroke="#EFEBE3"
          className="dark:stroke-[#D3CEC4]"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M236 268 H282 V298 A16 16 0 0 1 266 314 H252 A16 16 0 0 1 236 298 Z"
          fill="#EFEBE3"
          className="dark:fill-[#D3CEC4]"
        />
        <ellipse cx="259" cy="315" rx="31" ry="4" fill="#D9D3C7" className="dark:fill-[#9C968A]" />
      </g>

      {/* Small potted houseplant on right of table */}
      <g>
        <path d="M350 262 C348 242, 344 228, 338 214" stroke="#4D664B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M354 262 C358 242, 365 224, 376 212" stroke="#4D664B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M352 264 L352 228" stroke="#4D664B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="332" cy="224" rx="18" ry="8" transform="rotate(-38 332 224)" fill="#6E856B" />
        <ellipse cx="372" cy="222" rx="18" ry="8" transform="rotate(34 372 222)" fill="#7E977B" />
        <ellipse cx="352" cy="206" rx="11" ry="20" fill="#5D755A" />
        <ellipse cx="336" cy="252" rx="15" ry="7" transform="rotate(-22 336 252)" fill="#8FA68B" />
        <ellipse cx="369" cy="250" rx="15" ry="7" transform="rotate(20 369 250)" fill="#6E856B" />
        <path d="M332 268 H372 L366 312 A5 5 0 0 1 361 316 H343 A5 5 0 0 1 338 312 Z" fill="var(--clay)" />
        <rect x="328" y="262" width="48" height="10" rx="4" fill="#C99D79" className="dark:fill-[#B88B68]" />
      </g>
    </svg>
  );
}

export function HabitIllustration() {
  return (
    <svg
      viewBox="0 0 420 320"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="رسمة توضيحية هادئة لطاولة جانبية مرتبة وعليها مرآة شمسية دافئة ونبتة صغيرة"
    >
      <path
        d="M58 320 V156 A152 152 0 0 1 362 156 V320 Z"
        fill="#ECE7DC"
        className="dark:fill-[#262D27]"
      />
      <circle cx="212" cy="126" r="68" fill="var(--apricot)" opacity="0.92" />
      <circle cx="212" cy="126" r="68" fill="none" stroke="var(--clay)" strokeWidth="3" opacity="0.3" />
      <rect x="76" y="218" width="268" height="14" rx="4" fill="var(--wood)" />
      <rect x="98" y="232" width="10" height="88" fill="#5A4636" className="dark:fill-[#544436]" />
      <rect x="312" y="232" width="10" height="88" fill="#5A4636" className="dark:fill-[#544436]" />
      <rect x="108" y="274" width="204" height="8" rx="3" fill="var(--clay)" opacity="0.7" />
      <rect x="132" y="256" width="54" height="18" rx="3" fill="#6E856B" />
      <rect x="138" y="244" width="44" height="12" rx="3" fill="#D9D3C7" className="dark:fill-[#8F998E]" />
      <rect x="234" y="248" width="58" height="26" rx="4" fill="var(--clay)" opacity="0.85" />
      <rect x="252" y="258" width="22" height="4" rx="2" fill="#F2EDE3" opacity="0.7" />
      <ellipse cx="294" cy="196" rx="16" ry="22" fill="#6E856B" />
      <rect x="287" y="168" width="14" height="12" rx="3" fill="#6E856B" />
      <path d="M294 168 L286 130" stroke="#4D664B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M294 168 L306 134" stroke="#4D664B" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="278" cy="138" rx="11" ry="6" transform="rotate(-35 278 138)" fill="#8CA488" />
      <ellipse cx="312" cy="144" rx="11" ry="6" transform="rotate(32 312 144)" fill="#7A9476" />
      <rect x="116" y="196" width="46" height="22" rx="8" fill="#EFEBE3" className="dark:fill-[#C9C4BA]" />
      <rect x="128" y="182" width="16" height="14" rx="2" fill="#D9B189" />
      <rect x="174" y="206" width="48" height="12" rx="4" fill="#B88B68" />
    </svg>
  );
}

export function ArticleIllustration({type}: {type: Article['illustration']}) {
  switch (type) {
    case 'clouds':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Calm arch sky window */}
          <path d="M74 176 V92 A86 86 0 0 1 246 92 V176 Z" fill="#C9D7DB" className="dark:fill-[#384649]" />
          {/* Warm sun peeking behind cloud */}
          <circle cx="198" cy="82" r="28" fill="var(--apricot)" opacity="0.95" />
          {/* Fluffy minimalist cloud 1 */}
          <g fill="#F8F7F3" className="dark:fill-[#CFD6D7]">
            <circle cx="136" cy="96" r="22" />
            <circle cx="162" cy="86" r="26" />
            <circle cx="188" cy="99" r="18" />
            <rect x="122" y="96" width="76" height="22" rx="11" />
          </g>
          {/* Smaller cloud 2 */}
          <g fill="#F4F2EC" className="dark:fill-[#B8C2C4]" opacity="0.9">
            <circle cx="122" cy="136" r="14" />
            <circle cx="140" cy="132" r="16" />
            <rect x="114" y="136" width="38" height="12" rx="6" />
          </g>
          {/* Subtle sill */}
          <rect x="54" y="168" width="212" height="9" rx="4" fill="var(--wood)" opacity="0.72" />
        </svg>
      );

    case 'verse':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Warm apricot halo */}
          <circle cx="160" cy="95" r="64" fill="var(--apricot)" opacity="0.28" />
          {/* Open calm notebook / poetry book */}
          <path d="M58 50 Q110 42 160 56 L160 150 Q110 138 58 148 Z" fill="#FAF8F3" className="dark:fill-[#D6D2C9]" />
          <path d="M262 50 Q210 42 160 56 L160 150 Q210 138 262 148 Z" fill="#F2EDE3" className="dark:fill-[#C8C3B8]" />
          <line x1="160" y1="56" x2="160" y2="150" stroke="var(--clay)" strokeWidth="2.5" opacity="0.55" />
          {/* Soft verse lines */}
          <rect x="78" y="76" width="58" height="4" rx="2" fill="var(--sage)" opacity="0.65" />
          <rect x="78" y="92" width="46" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.35" />
          <rect x="78" y="108" width="54" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.3" />
          <rect x="184" y="78" width="52" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.35" />
          <rect x="184" y="94" width="60" height="4" rx="2" fill="var(--sage)" opacity="0.55" />
          <rect x="184" y="110" width="40" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.3" />
          {/* Delicate musical note */}
          <g fill="var(--clay)">
            <circle cx="226" cy="134" r="5" />
            <rect x="230" y="114" width="2.5" height="20" rx="1" />
            <path d="M231 114 L244 119 L244 123 L231 118 Z" />
          </g>
        </svg>
      );

    case 'cup':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Warm soft background arch */}
          <circle cx="160" cy="96" r="58" fill="var(--apricot)" opacity="0.24" />
          {/* Steam aroma curves */}
          <path d="M144 74 c-4 -10 5 -16 1 -26" stroke="var(--ink-subtle)" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
          <path d="M162 70 c-4 -10 5 -16 1 -26" stroke="var(--ink-subtle)" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.38" />
          <path d="M178 76 c-4 -10 5 -16 1 -26" stroke="var(--ink-subtle)" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.32" />
          {/* Mug handle */}
          <path d="M198 100 c18 0 18 28 0 28" fill="none" stroke="var(--clay)" strokeWidth="7" strokeLinecap="round" />
          {/* Special ceramic mug */}
          <path d="M122 86 h78 v42 a24 24 0 0 1 -24 24 h-30 a24 24 0 0 1 -24 -24 z" fill="#F2EDE3" className="dark:fill-[#D2CDC3]" />
          <rect x="122" y="110" width="78" height="22" fill="var(--clay)" opacity="0.72" />
          {/* Saucer & table line */}
          <ellipse cx="161" cy="154" rx="52" ry="6" fill="#C9D3C7" className="dark:fill-[#49574B]" />
          <rect x="46" y="160" width="228" height="6" rx="3" fill="var(--wood)" opacity="0.55" />
          {/* Small botanical sprig */}
          <path d="M84 156 C90 138, 98 122, 102 104" stroke="#5A7357" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="92" cy="126" rx="10" ry="5" transform="rotate(-32 92 126)" fill="#6E856B" />
          <ellipse cx="104" cy="114" rx="9" ry="4.5" transform="rotate(28 104 114)" fill="#8FA68B" />
        </svg>
      );

    case 'letter':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Paper card peeking out */}
          <g transform="rotate(-3 160 72)">
            <rect x="92" y="34" width="136" height="82" rx="6" fill="#FBF9F4" className="dark:fill-[#DEDAD0]" />
            <rect x="114" y="54" width="78" height="4.5" rx="2.2" fill="var(--sage)" opacity="0.65" />
            <rect x="114" y="68" width="52" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.3" />
          </g>
          {/* Soft envelope body */}
          <rect x="78" y="76" width="164" height="86" rx="8" fill="#EFE8DC" className="dark:fill-[#CFC7B9]" />
          {/* Envelope flaps */}
          <path d="M82 80 L160 128 L238 80" fill="none" stroke="var(--clay)" strokeWidth="2.2" opacity="0.45" />
          <path d="M82 158 L142 118" fill="none" stroke="var(--clay)" strokeWidth="1.6" opacity="0.25" />
          <path d="M238 158 L178 118" fill="none" stroke="var(--clay)" strokeWidth="1.6" opacity="0.25" />
          {/* Warm wax seal */}
          <circle cx="160" cy="124" r="14" fill="var(--clay)" />
          <circle cx="160" cy="124" r="9" fill="none" stroke="#F7F6F2" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );

    case 'corner':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Polaroid photo frame tilted subtly */}
          <g transform="rotate(-4 160 96)">
            <rect x="98" y="24" width="124" height="146" rx="8" fill="#FCFBF7" className="dark:fill-[#D6D2C9]" />
            {/* Inner photo sky/wall scene */}
            <rect x="110" y="36" width="100" height="96" rx="4" fill="#E9DEC8" className="dark:fill-[#8A7E6B]" />
            {/* Warm light dot / lamp glow */}
            <circle cx="176" cy="64" r="18" fill="var(--apricot)" />
            {/* Minimalist branch shadow */}
            <path d="M110 122 Q138 92 162 82" stroke="#6D5642" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.55" />
            <ellipse cx="132" cy="96" rx="11" ry="5" transform="rotate(-38 132 96)" fill="#6E856B" opacity="0.7" />
            <ellipse cx="148" cy="86" rx="10" ry="4.5" transform="rotate(-24 148 86)" fill="#5E755B" opacity="0.65" />
            {/* Caption line beneath photo */}
            <rect x="128" y="148" width="64" height="5" rx="2.5" fill="var(--ink-subtle)" opacity="0.4" />
          </g>
          {/* Small tape piece at top */}
          <rect x="144" y="18" width="32" height="12" rx="2" fill="var(--sage)" opacity="0.5" transform="rotate(3 160 24)" />
        </svg>
      );

    case 'rain':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Calm window frame */}
          <rect x="94" y="26" width="132" height="142" rx="10" fill="#C7D4CF" className="dark:fill-[#394641]" />
          {/* Soft muted clouds at top */}
          <g fill="#E9EFEA" className="dark:fill-[#7F918A]">
            <circle cx="132" cy="54" r="18" />
            <circle cx="158" cy="48" r="22" />
            <circle cx="186" cy="55" r="16" />
          </g>
          {/* Gentle falling rain drops */}
          <g stroke="#5F786E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
            <line x1="126" y1="88" x2="120" y2="102" />
            <line x1="150" y1="96" x2="144" y2="110" />
            <line x1="176" y1="86" x2="170" y2="100" />
            <line x1="196" y1="100" x2="190" y2="114" />
            <line x1="134" y1="122" x2="128" y2="136" />
            <line x1="164" y1="126" x2="158" y2="140" />
            <line x1="188" y1="128" x2="182" y2="142" />
          </g>
          {/* Subtle mullions */}
          <line x1="160" y1="26" x2="160" y2="168" stroke="#E2E8E5" className="dark:stroke-[#212925]" strokeWidth="5" />
          <line x1="94" y1="108" x2="226" y2="108" stroke="#E2E8E5" className="dark:stroke-[#212925]" strokeWidth="5" />
          {/* Sill */}
          <rect x="78" y="164" width="164" height="9" rx="4" fill="var(--wood)" opacity="0.7" />
        </svg>
      );

    case 'accidents':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Two cheerful pinned notes */}
          <g transform="rotate(-6 112 94)">
            <rect x="64" y="48" width="96" height="84" rx="6" fill="#F2D7A8" className="dark:fill-[#C8A874]" />
            <circle cx="112" cy="58" r="4" fill="var(--clay)" />
            {/* Tiny calm smile arc */}
            <circle cx="101" cy="86" r="2.6" fill="#5D4B34" />
            <circle cx="123" cy="86" r="2.6" fill="#5D4B34" />
            <path d="M98 98 Q112 110 126 98" fill="none" stroke="#5D4B34" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <g transform="rotate(5 208 102)">
            <rect x="160" y="58" width="96" height="84" rx="6" fill="#FAF8F3" className="dark:fill-[#D4D0C7]" />
            <circle cx="208" cy="68" r="4" fill="var(--sage)" />
            <rect x="180" y="90" width="56" height="4.5" rx="2.2" fill="var(--sage)" opacity="0.65" />
            <rect x="180" y="104" width="42" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.35" />
            <rect x="180" y="118" width="50" height="4" rx="2" fill="var(--ink-subtle)" opacity="0.3" />
          </g>
        </svg>
      );

    case 'lamp':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Warm apricot cone of light */}
          <polygon points="122,78 198,78 242,162 78,162" fill="var(--apricot)" opacity="0.32" />
          {/* Lamp shade */}
          <path d="M126 36 H194 L206 82 H114 Z" fill="var(--apricot)" />
          {/* Lamp stand */}
          <rect x="156" y="82" width="8" height="72" rx="3" fill="var(--wood)" />
          <ellipse cx="160" cy="156" rx="28" ry="6" fill="var(--wood)" />
          {/* Tiny closed book resting beside lamp */}
          <rect x="206" y="144" width="54" height="14" rx="3" fill="var(--sage)" />
          <rect x="44" y="158" width="232" height="8" rx="4" fill="#6D5642" opacity="0.55" />
        </svg>
      );

    case 'bookmark':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Calm hardcover book */}
          <rect x="92" y="34" width="136" height="128" rx="8" fill="#6E856B" />
          <rect x="92" y="34" width="18" height="128" rx="4" fill="#586C56" />
          {/* Paper bookmark / secret note peeking out from the top */}
          <path d="M168 16 H204 V88 L186 74 L168 88 Z" fill="var(--apricot)" />
          <line x1="176" y1="36" x2="196" y2="36" stroke="#6D5642" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="176" y1="46" x2="192" y2="46" stroke="#6D5642" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          {/* Subtle cover emblem */}
          <rect x="132" y="108" width="68" height="5" rx="2.5" fill="#E5EAE3" opacity="0.6" />
          <rect x="142" y="120" width="48" height="4" rx="2" fill="#E5EAE3" opacity="0.4" />
        </svg>
      );

    case 'ayah':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Calm arch doorway into soft morning light */}
          <circle cx="160" cy="86" r="56" fill="var(--amber)" opacity="0.22" />
          <path d="M100 166 V90 A60 60 0 0 1 220 90 V166 Z" fill="none" stroke="var(--sage)" strokeWidth="2.5" opacity="0.65" />
          <path d="M112 166 V92 A48 48 0 0 1 208 92 V166 Z" fill="var(--sage)" opacity="0.16" />
          {/* Crescent & subtle lantern light */}
          <path d="M166 56 a18 18 0 1 0 14 28 a13 13 0 1 1 -14 -28 z" fill="var(--amber)" opacity="0.92" />
          {/* Quiet horizon lines representing ease after hardship */}
          <line x1="126" y1="122" x2="194" y2="122" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <line x1="138" y1="134" x2="182" y2="134" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" opacity="0.38" />
          <rect x="74" y="164" width="172" height="5" rx="2.5" fill="var(--sage)" opacity="0.4" />
        </svg>
      );

    case 'hadith':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Steady stepping stones along a gentle path */}
          <circle cx="160" cy="54" r="22" fill="var(--amber)" opacity="0.26" />
          <circle cx="160" cy="54" r="7" fill="var(--amber)" opacity="0.92" />
          <ellipse cx="160" cy="156" rx="34" ry="8" fill="var(--sage)" opacity="0.62" />
          <ellipse cx="144" cy="134" rx="26" ry="7" fill="var(--sage)" opacity="0.48" />
          <ellipse cx="168" cy="114" rx="21" ry="6" fill="var(--sage)" opacity="0.38" />
          <ellipse cx="154" cy="96" rx="15" ry="4.5" fill="var(--sage)" opacity="0.28" />
          <ellipse cx="162" cy="82" rx="10" ry="3" fill="var(--sage)" opacity="0.22" />
          {/* Soft botanical arcs framing path */}
          <path d="M74 166 Q94 118 118 100" stroke="var(--sage)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.38" />
          <path d="M246 166 Q226 118 202 100" stroke="var(--sage)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.38" />
        </svg>
      );

    case 'prophet':
      return (
        <svg viewBox="0 0 320 190" className="w-full h-full block">
          {/* Calm deep night waves & warm distant star */}
          <circle cx="160" cy="60" r="28" fill="var(--amber)" opacity="0.18" />
          <circle cx="160" cy="60" r="5" fill="var(--amber)" opacity="0.95" />
          <path d="M160 44 V76 M144 60 H176" stroke="var(--amber)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
          {/* Layered calm ocean waves */}
          <path d="M0 118 Q80 96 160 118 T320 118 V190 H0 Z" fill="#5D7872" opacity="0.25" />
          <path d="M0 136 Q80 116 160 136 T320 136 V190 H0 Z" fill="#466059" opacity="0.36" />
          <path d="M0 156 Q80 140 160 156 T320 156 V190 H0 Z" fill="#2E443C" opacity="0.52" />
          {/* Subtle reflection of light on water */}
          <line x1="150" y1="126" x2="170" y2="126" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="154" y1="138" x2="166" y2="138" stroke="var(--amber)" strokeWidth="1.6" strokeLinecap="round" opacity="0.3" />
        </svg>
      );
  }
}

export function RainyRoadBackdrop() {
  const streaks = [
    {left: '6%', duration: '1.8s', delay: '0s', height: '14%'},
    {left: '14%', duration: '2.3s', delay: '0.6s', height: '18%'},
    {left: '23%', duration: '1.9s', delay: '1.1s', height: '12%'},
    {left: '34%', duration: '2.5s', delay: '0.2s', height: '16%'},
    {left: '44%', duration: '2.1s', delay: '0.8s', height: '14%'},
    {left: '56%', duration: '1.7s', delay: '0.4s', height: '15%'},
    {left: '65%', duration: '2.4s', delay: '1.3s', height: '19%'},
    {left: '74%', duration: '2.0s', delay: '0.1s', height: '13%'},
    {left: '83%', duration: '2.2s', delay: '0.9s', height: '17%'},
    {left: '92%', duration: '1.85s', delay: '0.5s', height: '14%'},
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id="rain-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1512" />
            <stop offset="48%" stopColor="#1A2620" />
            <stop offset="100%" stopColor="#101714" />
          </linearGradient>
          <radialGradient id="mist-clearing" cx="50%" cy="46%" r="36%">
            <stop offset="0%" stopColor="#5D7466" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#2A3A31" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#121815" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="distant-amber-light" cx="50%" cy="46%" r="12%">
            <stop offset="0%" stopColor="#D9A76A" stopOpacity="0.52" />
            <stop offset="40%" stopColor="#B87A4A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#121815" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wet-asphalt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#29332E" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#1A221E" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#121815" stopOpacity="1" />
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#rain-sky)" />
        <rect width="1440" height="760" fill="url(#mist-clearing)" />

        {/* Distant canopy tree silhouettes arching over road */}
        <path
          d="M0 0 H1440 V360 Q1140 240 880 300 Q720 340 560 300 Q300 240 0 360 Z"
          fill="#0D1410"
          opacity="0.72"
        />
        <g fill="#131D17" opacity="0.88">
          <ellipse cx="140" cy="180" rx="220" ry="170" />
          <ellipse cx="340" cy="240" rx="180" ry="150" />
          <ellipse cx="1300" cy="180" rx="220" ry="170" />
          <ellipse cx="1100" cy="240" rx="180" ry="150" />
        </g>

        {/* Wet perspective asphalt road */}
        <polygon points="620,388 820,388 1280,760 160,760" fill="url(#wet-asphalt)" />
        {/* Soft center road line reflection */}
        <polygon points="717,406 723,406 734,760 706,760" fill="#DDE3DE" opacity="0.16" />
        {/* Left & right soft curb edges */}
        <line x1="620" y1="388" x2="160" y2="760" stroke="#6F8A78" strokeWidth="1.5" opacity="0.18" />
        <line x1="820" y1="388" x2="1280" y2="760" stroke="#6F8A78" strokeWidth="1.5" opacity="0.18" />

        {/* Distant warm amber road light + wet reflection */}
        <ellipse cx="720" cy="368" rx="180" ry="120" fill="url(#distant-amber-light)" className="road-glow" />
        <circle cx="678" cy="370" r="4" fill="#D9A76A" opacity="0.85" className="road-glow" />
        <ellipse cx="678" cy="435" rx="6" ry="38" fill="#D9A76A" opacity="0.14" className="road-glow" />

        {/* Gentle misty veil across horizon */}
        <rect y="330" width="1440" height="120" fill="#212D27" opacity="0.18" />
      </svg>

      {/* Ultra-subtle animated falling rain streaks */}
      <div className="absolute inset-0 overflow-hidden opacity-25">
        {streaks.map((s, idx) => (
          <span
            key={idx}
            className="rain-streak absolute top-0 w-px bg-gradient-to-b from-transparent via-[#9AA59F] to-transparent"
            style={{
              left: s.left,
              height: s.height,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* Measured dark forest scrim guaranteeing crisp Arabic text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to left, rgba(18, 24, 21, 0.88) 0%, rgba(18, 24, 21, 0.62) 52%, rgba(18, 24, 21, 0.52) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, #121815 0%, rgba(18, 24, 21, 0) 100%)',
        }}
      />
    </div>
  );
}

export function RainyRoadCardIllustration() {
  return (
    <svg
      viewBox="0 0 900 320"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="مشهد سينمائي لطريق ممطر وسط غابة خضراء ليلاً مع إشارة حمراء بعيدة"
    >
      <defs>
        <linearGradient id="skyMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070d09" />
          <stop offset="48%" stopColor="#172b1e" />
          <stop offset="75%" stopColor="#294433" />
          <stop offset="100%" stopColor="#0d1811" />
        </linearGradient>
        <radialGradient id="topCanopyLight" cx="50%" cy="15%" r="55%">
          <stop offset="0%" stopColor="#f4f8f2" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#6fa07e" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#070d09" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#233128" />
          <stop offset="40%" stopColor="#131c16" />
          <stop offset="100%" stopColor="#080d0a" />
        </linearGradient>
        <linearGradient id="brightRoadLine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#f4f8f2" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
        <radialGradient id="redTrafficBokeh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff8a8a" stopOpacity="1" />
          <stop offset="28%" stopColor="#e05252" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#e05252" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="redRoadReflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e05252" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#e05252" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky & Canopy Filtered Light */}
      <rect width="900" height="320" fill="url(#skyMist)" />
      <rect width="900" height="320" fill="url(#topCanopyLight)" />

      {/* Overhanging Dark Forest Trees */}
      <path d="M0,0 L390,0 C340,65 290,115 245,155 C195,180 120,185 0,190 Z" fill="#08100b" />
      <path d="M0,15 C245,10 310,75 265,135 C225,165 130,175 0,178 Z" fill="#101d14" opacity="0.9" />
      <path d="M900,0 L510,0 C560,65 610,115 655,155 C705,180 780,185 900,190 Z" fill="#08100b" />
      <path d="M900,15 C655,10 590,75 635,135 C675,165 770,175 900,178 Z" fill="#101d14" opacity="0.9" />

      {/* Distant Red Traffic Light */}
      <rect x="403" y="132" width="8" height="20" rx="2" fill="#060a07" />
      <circle cx="407" cy="139" r="38" fill="url(#redTrafficBokeh)" className="animate-pulse-slow" />
      <circle cx="407" cy="139" r="4.5" fill="#ff9e9e" />

      {/* Wet Asphalt Road */}
      <polygon points="365,160 535,160 890,320 10,320" fill="url(#asphalt)" />
      {/* Horizon Mist Sheen */}
      <ellipse cx="450" cy="166" rx="145" ry="22" fill="#f4f8f2" opacity="0.22" />
      {/* Red Traffic Light Reflection on Wet Asphalt */}
      <polygon points="399,165 415,165 402,265 360,265" fill="url(#redRoadReflect)" />

      {/* Luminous White Center Road Line & Wet Glow */}
      <polygon points="440,164 460,164 495,320 405,320" fill="#f4f8f2" opacity="0.12" />
      <polygon points="447,164 453,164 464,320 436,320" fill="url(#brightRoadLine)" />

      {/* Split Arrow Marking */}
      <g transform="translate(300, 225) scale(1.05)" opacity="0.9">
        <polygon points="20,58 38,58 52,14 39,14" fill="#f4f8f2" />
        <polygon points="32,22 10,22 20,11 20,33" fill="#f4f8f2" />
        <polygon points="50,22 76,22 65,11 65,33" fill="#f4f8f2" />
      </g>

      {/* Subtle Rain Streaks inside Hero View */}
      <g stroke="#f4f8f2" strokeOpacity="0.2" strokeWidth="1.2">
        <line x1="140" y1="20" x2="128" y2="82" />
        <line x1="295" y1="45" x2="285" y2="105" />
        <line x1="600" y1="15" x2="588" y2="80" />
        <line x1="750" y1="70" x2="736" y2="138" />
      </g>
    </svg>
  );
}
