const spread = "flex justify-between whitespace-pre";

export default function Logo({ large = false }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 40 40" className={large ? "h-11 w-11" : "h-9 w-9"} aria-hidden="true">
        <path d="M34 7C20 2 6 9 12 17c4 5 17 4 16 9-1 4-10 6-20 3 12 10 29 4 27-5-2-8-18-7-18-11 0-4 8-8 17-6z" fill="#ff8a00" />
        <path d="M3 33c10 5 22 4 29-2-9 2-19 3-29 2z" fill="#0b5cff" />
      </svg>
      <span className="inline-flex flex-col leading-none">
        <span className={`font-semibold text-white ${large ? "text-[30px]" : "text-[22px]"}`}>Swametra</span>
        <span className="sr-only">Technologies. Build, Automate, Transform</span>
        <span aria-hidden="true" className={`${spread} mt-0.5 font-semibold text-white ${large ? "text-[11px]" : "text-[9px]"}`}>
          {[..."TECHNOLOGIES"].map((letter, i) => <span key={i}>{letter}</span>)}
        </span>
        <span aria-hidden="true" className={`${spread} mt-1 text-soft ${large ? "text-[10px]" : "text-[7.5px]"}`}>
          {["Build", "|", "Automate", "|", "Transform"].map((word, i) => <span key={i}>{word}</span>)}
        </span>
      </span>
    </span>
  );
}