export default function Logo({ large = false }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className={large ? "h-11 w-11" : "h-9 w-9"} aria-hidden="true">
        <path d="M34 7C20 2 6 9 12 17c4 5 17 4 16 9-1 4-10 6-20 3 12 10 29 4 27-5-2-8-18-7-18-11 0-4 8-8 17-6z" fill="#ff8a00" />
        <path d="M3 33c10 5 22 4 29-2-9 2-19 3-29 2z" fill="#0b5cff" />
      </svg>
      <span className="leading-none">
        <span className={`block font-semibold text-white ${large ? "text-2xl" : "text-lg"}`}>Swametra</span>
        <span className="block text-[9px] font-semibold tracking-[0.25em] text-white">TECHNOLOGIES</span>
        <span className="block text-[8px] text-soft">Build | Automate | Transform</span>
      </span>
    </span>
  );
}
