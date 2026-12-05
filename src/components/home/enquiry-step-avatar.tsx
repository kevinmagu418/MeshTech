export type EnquiryStep = 'choose' | 'message' | 'confirm';

export function EnquiryStepAvatar({ step }: { step: EnquiryStep }) {
  return (
    <svg viewBox="0 0 180 132" aria-hidden="true" focusable="false">
      <circle cx="90" cy="68" r="58" fill="#FBF9F3" />
      <circle cx="43" cy="31" r="10" fill="#FF7A1A" opacity=".85" />
      <circle cx="137" cy="97" r="7" fill="#FF7A1A" opacity=".55" />

      {step === 'choose' && (
        <>
          <rect x="101" y="36" width="42" height="55" rx="8" fill="#F5F1E7" stroke="#1E2D60" strokeWidth="2.5" />
          <rect x="109" y="45" width="25" height="16" rx="3" fill="#1E2D60" />
          <path d="M108 69h27M108 76h20M108 83h15" stroke="#737568" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M57 91c3-18 11-27 25-27s22 9 25 27v8H57z" fill="#1E2D60" />
          <circle cx="82" cy="47" r="16" fill="#C7835B" />
          <path d="M66 47c0-13 7-21 17-21 10 0 17 8 17 19-6-1-12-5-16-10-4 6-10 10-18 12z" fill="#1E2D60" />
          <path d="M86 69l12 11" stroke="#C7835B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="77" cy="48" r="1.6" fill="#1E2D60" />
          <circle cx="88" cy="48" r="1.6" fill="#1E2D60" />
        </>
      )}

      {step === 'message' && (
        <>
          <path d="M105 31h36a8 8 0 018 8v23a8 8 0 01-8 8h-5l-8 8v-8h-23a8 8 0 01-8-8V39a8 8 0 018-8z" fill="#1E2D60" />
          <circle cx="116" cy="50" r="3" fill="#F5F1E7" />
          <circle cx="128" cy="50" r="3" fill="#FF7A1A" />
          <circle cx="140" cy="50" r="3" fill="#F5F1E7" />
          <path d="M52 92c3-18 11-27 25-27s22 9 25 27v8H52z" fill="#FF7A1A" />
          <circle cx="77" cy="48" r="16" fill="#C7835B" />
          <path d="M61 47c1-13 7-21 17-21s16 8 17 19c-8-1-14-5-18-10-4 6-9 10-16 12z" fill="#1E2D60" />
          <rect x="91" y="61" width="19" height="31" rx="5" fill="#FBF9F3" stroke="#1E2D60" strokeWidth="2.5" transform="rotate(9 91 61)" />
          <circle cx="101" cy="85" r="1.7" fill="#1E2D60" />
          <circle cx="72" cy="49" r="1.6" fill="#1E2D60" />
          <circle cx="83" cy="49" r="1.6" fill="#1E2D60" />
        </>
      )}

      {step === 'confirm' && (
        <>
          <path d="M93 30h43a8 8 0 018 8v18a8 8 0 01-8 8h-9l-8 8v-8H93a8 8 0 01-8-8V38a8 8 0 018-8z" fill="#1E2D60" />
          <path d="M99 48l7 7 14-15" fill="none" stroke="#FF7A1A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 96c2-15 9-23 21-23 11 0 18 8 20 23v5H31z" fill="#FF7A1A" />
          <circle cx="52" cy="59" r="14" fill="#C7835B" />
          <path d="M38 58c0-12 6-19 15-19s15 7 15 18c-7-1-12-4-16-9-3 5-8 8-14 10z" fill="#1E2D60" />
          <path d="M91 99c2-15 9-23 21-23 11 0 18 8 20 23v5H91z" fill="#1E2D60" />
          <circle cx="112" cy="62" r="14" fill="#C7835B" />
          <path d="M98 61c0-12 6-19 15-19s15 7 15 18c-7-1-12-4-16-9-3 5-8 8-14 10z" fill="#1E2D60" />
          <circle cx="48" cy="60" r="1.5" fill="#1E2D60" />
          <circle cx="57" cy="60" r="1.5" fill="#1E2D60" />
          <circle cx="108" cy="63" r="1.5" fill="#1E2D60" />
          <circle cx="117" cy="63" r="1.5" fill="#1E2D60" />
        </>
      )}
    </svg>
  );
}
