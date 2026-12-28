// Original logo file badli nahi gayi. CSS sirf aas-paas ki khali jagah chhupata hai.
export default function Logo({ large = false }) {
  return (
    <span
      className={`relative block aspect-[829/643] shrink-0 overflow-hidden rounded-lg bg-[#f7f7f7] ${large ? "h-32 sm:h-36" : "h-16"}`}
    >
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