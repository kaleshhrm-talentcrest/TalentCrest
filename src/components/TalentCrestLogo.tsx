interface TalentCrestLogoProps {
  variant?: 'navbar' | 'footer';
}

export function TalentCrestLogo({ variant = 'navbar' }: TalentCrestLogoProps) {
  const isFooter = variant === 'footer';

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${
        isFooter ? 'w-[216px] sm:w-[248px]' : 'w-[126px] sm:w-[158px] md:w-[174px]'
      }`}
    >
      {/* Tightly framed Crest + TalentCrest wordmark from the brand PNG, color-blended for dark canvas */}
      <div className="relative w-full aspect-[2.33/1] overflow-hidden">
        <img
          src="/assets/aistudio/TalentCrest_Growth_Crest_Logo_0f84e23d.png"
          alt="TalentCrest"
          className="absolute -left-[8.75%] -top-[11.73%] w-[117.64%] max-w-none h-auto pointer-events-none [filter:invert(1)_hue-rotate(180deg)_brightness(1.22)_contrast(1.06)_saturate(1.25)_drop-shadow(0_2px_10px_rgba(56,189,248,0.22))]"
        />
      </div>

      {/* Razor-sharp Management Solutions tagline matched to the original lockup */}
      <div
        className={`flex items-center w-full ${
          isFooter ? 'mt-1.5 gap-2.5' : 'mt-0.5 gap-1.5 sm:gap-2'
        }`}
      >
        <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-transparent via-cyan-400/75 to-slate-200/90" />
        <span
          className={`font-display font-bold uppercase text-white whitespace-nowrap leading-none ${
            isFooter
              ? 'text-[11px] sm:text-xs tracking-[0.22em]'
              : 'text-[7.5px] sm:text-[9.5px] md:text-[10.5px] tracking-[0.14em] sm:tracking-[0.17em]'
          }`}
        >
          Management Solutions
        </span>
        <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-l from-transparent via-cyan-400/75 to-slate-200/90" />
      </div>
    </div>
  );
}
