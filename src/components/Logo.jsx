// Original logo file badli nahi gayi. CSS sirf aas-paas ki khali jagah chhupata hai.
const SRC = "/images/swametra-logo.png";
const ALT = "Swametra Technologies - Build, Automate, Transform";

// Original image ka ek hissa dikhata hai
function Crop({ className, imgClassName, alt = "" }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className}`}>
      <img
        src={SRC}
        alt={alt}
        width="1130"
        height="755"
        className={`absolute h-auto max-w-none ${imgClassName}`}
      />
    </span>
  );
}

export default function Logo({ large = false }) {
  return (
    <>
      {/* Laptop mockup, footer aur 900-1023px header: pehle jaisa logo */}
      <span
        className={`relative block aspect-[829/643] shrink-0 overflow-hidden rounded-lg bg-[#f7f7f7] ${large ? "h-32 sm:h-36" : "h-16 [header_&]:max-[899px]:hidden [header_&]:min-[1024px]:hidden"}`}
      >
        <img
          src={SRC}
          alt={ALT}
          width="1130"
          height="755"
          className="absolute left-[-18.82%] top-[-3.89%] h-auto w-[136.31%] max-w-none"
        />
      </span>

      {/* Header: S mark aur naam side by side (mobile par beech mein, laptop par left) */}
      {!large && (
        <span className="hidden h-11! items-center gap-1.5 rounded-lg bg-[#f7f7f7] px-2 [header_&]:min-[1024px]:flex [header_&]:max-[899px]:flex [header_&]:max-[899px]:absolute [header_&]:max-[899px]:left-1/2 [header_&]:max-[899px]:top-1/2 [header_&]:max-[899px]:-translate-x-1/2 [header_&]:max-[899px]:-translate-y-1/2">
          <Crop
            className="aspect-[402/390] h-9"
            imgClassName="left-[-95.27%] top-[-8.97%] w-[281.09%]"
          />
          <Crop
            alt={ALT}
            className="aspect-[813/170] h-7"
            imgClassName="left-[-20.3%] top-[-252.94%] w-[138.99%]"
          />
        </span>
      )}
    </>
  );
}
