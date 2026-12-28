import { useState } from "react";

export default function ProfileCard({ person, reverse = false }) {
  const { name, designation, company, photo, bio, circleCrop } = person;
  const [missing, setMissing] = useState(false);
  const alt = `${name}, ${designation} of ${company}`;

  return (
    <article
      className={`card-glow group grid items-center gap-6 p-4 transition duration-700 hover:border-brand-orange sm:p-6 starting:translate-y-3 starting:opacity-0 ${
        reverse ? "md:grid-cols-[1fr_minmax(0,320px)]" : "md:grid-cols-[minmax(0,320px)_1fr]"
      }`}
    >
      <div
        className={`mx-auto w-full max-w-xs overflow-hidden border-2 border-brand-orange/70 shadow-[0_0_35px_rgb(11_92_255/0.45)] ${
          circleCrop ? "relative aspect-square rounded-full" : "rounded-xl"
        } ${reverse ? "md:order-2" : ""}`}
      >
        {missing ? (
          <p className="flex aspect-square h-full items-center justify-center p-4 text-center text-sm text-soft">Photo coming soon</p>
        ) : circleCrop ? (
          <img src={photo} alt={alt} style={circleCrop} className="absolute h-auto max-w-none" onError={() => setMissing(true)} />
        ) : (
          <img src={photo} alt={alt} width="728" height="737" className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" onError={() => setMissing(true)} />
        )}
      </div>
      <div className={`text-center md:text-left ${reverse ? "md:order-1" : ""}`}>
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="mt-1 font-semibold text-brand-orange">{designation}</p>
        <p className="text-sm text-soft">{company}</p>
        <span className="mx-auto mt-3 block h-1 w-12 rounded bg-brand-blue md:mx-0" />
        <p className="mt-3 text-sm leading-relaxed text-soft">{bio}</p>
      </div>
    </article>
  );
}