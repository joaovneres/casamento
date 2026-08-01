import Image from "next/image";

// Ramos de glicínia (wisteria) em aquarela — assets da identidade visual.
const ramos = {
  1: { src: "/ramo-1.png", w: 1345, h: 1768 },
  2: { src: "/ramo-2.png", w: 1346, h: 1935 },
  3: { src: "/ramo-3.png", w: 1362, h: 1500 },
  4: { src: "/ramo-4.png", w: 552, h: 1936 },
} as const;

export function Ramo({
  n,
  className = "",
  flip = false,
}: {
  n: keyof typeof ramos;
  className?: string;
  flip?: boolean;
}) {
  const r = ramos[n];
  return (
    <Image
      src={r.src}
      alt=""
      aria-hidden
      width={r.w}
      height={r.h}
      className={`pointer-events-none absolute h-auto select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    />
  );
}
