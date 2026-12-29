// Original logo file badli nahi gayi. CSS sirf aas-paas ki khali jagah chhupata hai.
const SRC = "/images/swametra-logo.png";
const ALT = "Swametra Technologies - Build, Automate, Transform";

export default function Logo({ large = false }) {
  return (
    <>
      {/* Laptop mockup aur footer: pehle jaisa logo */}
      <span
        className={`relative block aspect-[829/643] shrink-0 overflow-hidden rounded-lg bg-[#f7f7f7] ${large ? "h-32 sm:h-36" : "h-16 [header_&]:hidden"}`}
      >
        <img
          src={SRC}
          alt={ALT}
          width="1130"
          height="755"
          className="absolute left-[-18.82%] top-[-3.89%] h-auto w-[136.31%] max-w-none"
        />
      </span>

      {/* Header: S logo alag, naam alag (phone par beech mein, laptop par left) */}
      {!large && (
        <span className="hidden items-center gap-2 [header_&]:flex [header_&]:max-[899px]:absolute [header_&]:max-[899px]:left-1/2 [header_&]:max-[899px]:top-1/2 [header_&]:max-[899px]:-translate-x-1/2 [header_&]:max-[899px]:-translate-y-1/2">
          <img
            src="/images/swametra-mark.png"
            alt=""
            width="402"
            height="390"
            className="h-12 w-auto shrink-0"
          />
          <span className="flex flex-col whitespace-nowrap leading-none min-[900px]:max-[1023px]:sr-only">
            <span className="text-[22px] font-semibold text-white">Swametra</span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-white">Technologies</span>
          </span>
        </span>
      )}
    </>
  );
}
