export default function Logo({ large = false }) {
  // Laptop screen: poora original logo (file badli nahi gayi)
  if (large) {
    return (
      <span className="relative block aspect-[829/643] h-32 shrink-0 overflow-hidden rounded-lg bg-[#f7f7f7] sm:h-36">
        <img
          src="/images/swametra-logo.png"
          alt="Swametra Technologies - Build, Automate, Transform"
          width="1130"
          height="755"
          className="absolute left-[-18.82%] top-[-3.89%] h-auto w-[136.31%] max-w-none"
        />
      </span>
    );
  }

  // Header aur footer: S logo alag, naam alag (header mein phone par beech mein)
  return (
    <span className="flex flex-col items-start justify-center [header_&]:max-[899px]:absolute [header_&]:max-[899px]:left-1/2 [header_&]:max-[899px]:top-1/2 [header_&]:max-[899px]:-translate-x-1/2 [header_&]:max-[899px]:-translate-y-1/2">
      <span className="flex items-center gap-2">
        <img src="/images/swametra-mark.png" alt="" width="402" height="390" className="h-12 w-auto shrink-0" />
        <span className="flex flex-col whitespace-nowrap leading-none [header_&]:min-[900px]:max-[1023px]:sr-only">
          <span className="text-[22px] font-semibold text-white">Swametra</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-white">Technologies</span>

          {/* Tagline: header mein naam ke neeche */}
          <span className="mt-1.5 hidden items-center justify-between gap-1 text-[9px] font-medium text-soft [header_&]:flex">
            Build <span className="text-brand-orange" aria-hidden="true">•</span>
            Automate <span className="text-brand-orange" aria-hidden="true">•</span>
            Transform
          </span>
        </span>
      </span>

      {/* Tagline sirf footer mein */}
      <span className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-soft [header_&]:hidden">
        Build <span className="text-brand-orange" aria-hidden="true">•</span>
        Automate <span className="text-brand-orange" aria-hidden="true">•</span>
        Transform
      </span>
    </span>
  );
}
