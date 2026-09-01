import Image from "next/image";

const perforations = Array.from({ length: 18 });

const photoFrames = [
  [
    { src: "/image/film/photo-01.jpeg", position: "object-[54%_26%]" },
    { src: "/image/film/photo-02.jpeg", position: "object-[50%_36%]" },
  ],
  [
    { src: "/image/film/photo-03.jpeg", position: "object-[53%_34%]" },
    { src: "/image/film/photo-04.jpeg", position: "object-[50%_28%]" },
  ],
  [
    { src: "/image/film/photo-05.jpeg", position: "object-[46%_52%]" },
    { src: "/image/film/photo-06.jpeg", position: "object-[52%_45%]" },
  ],
  [
    { src: "/image/film/photo-07.jpeg", position: "object-[35%_42%]" },
    { src: "/image/film/photo-08-retro.png", position: "object-[46%_54%]" },
  ],
];

function PhotoFrame({
  photos,
  frameNumber,
}: {
  photos: (typeof photoFrames)[number];
  frameNumber: number;
}) {
  return (
    <div className="relative isolate overflow-hidden border border-[#fbfaf7]/36 bg-[#131410] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.4)]">
      <div className="absolute inset-[3px] grid grid-cols-2 gap-[2px] bg-[#131410]">
        {photos.map((photo, index) => (
          <div key={photo.src} className="relative overflow-hidden bg-[#30362b]">
            <Image
              alt=""
              fill
              sizes="(max-width: 640px) 32vw, 18vw"
              src={photo.src}
              className={`${photo.position} object-cover grayscale sepia-[0.38] hue-rotate-[56deg] saturate-[0.65] brightness-[0.76] contrast-[1.14]`}
            />
            <div className="absolute inset-0 bg-[#9ca688]/24 mix-blend-color" />
            <div className="absolute inset-0 bg-[linear-gradient(108deg,rgba(255,255,255,0.14),transparent_28%,rgba(6,9,5,0.22))]" />
            <span className="absolute bottom-1 left-1 z-10 font-mono text-[0.28rem] tracking-[0.11em] text-[#f5f1df]/58 sm:text-[0.34rem]">
              {String(frameNumber * 2 - 1 + index).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.035)_0,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_4px)] opacity-70" />
      <span className="absolute left-1 top-1 z-10 font-mono text-[0.3rem] tracking-[0.13em] text-[#f5f1df]/64 sm:text-[0.38rem]">
        PRA · {String(frameNumber).padStart(2, "0")}
      </span>
      <span className="absolute bottom-1 right-1 z-10 font-mono text-[0.28rem] tracking-[0.11em] text-[#f5f1df]/52 sm:text-[0.34rem]">
        35MM
      </span>
    </div>
  );
}

/**
 * Decorative background layer for the cinematic skills / experience scene.
 * Place it inside a `relative isolate overflow-hidden` container and put the
 * readable content in a `relative z-10` sibling.
 */
export default function FilmStrip() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_21%,rgba(251,250,247,0.18),transparent_19rem),radial-gradient(circle_at_18%_82%,rgba(91,14,12,0.36),transparent_26rem)]" />
      <div className="absolute -left-24 top-[14%] h-72 w-72 rounded-full bg-[#fbfaf7]/10 blur-3xl sm:h-96 sm:w-96" />

      <div className="absolute left-[60%] top-1/2 h-[122%] min-h-[48rem] w-[86vw] max-w-[48rem] -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] sm:left-[57%] sm:w-[68vw] lg:left-[67%] lg:w-[min(58vw,48rem)] lg:-rotate-[5deg]">
        <div className="relative h-full overflow-hidden rounded-[0.18rem] border border-[#fbfaf7]/25 bg-[#5b0e0c] shadow-[-1.1rem_1.3rem_0_rgba(30,5,10,0.3),0_1.7rem_3.8rem_rgba(35,6,12,0.4)]">
          <div className="absolute inset-x-[10.5%] inset-y-0 border-x border-[#fbfaf7]/16" />
          <div className="absolute inset-x-0 top-[1.2%] h-px bg-[#fbfaf7]/36" />
          <div className="absolute inset-x-0 bottom-[1.2%] h-px bg-black/50" />

          <div className="absolute inset-y-[2.5%] left-[2.4%] flex w-[5.6%] flex-col justify-around py-1">
            {perforations.map((_, index) => (
              <span
                key={`left-perforation-${index}`}
                className="h-[clamp(0.55rem,1.3vw,0.92rem)] w-full rounded-[0.08rem] border border-black/20 bg-[#efede8]/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
              />
            ))}
          </div>

          <div className="absolute inset-y-[2.5%] right-[2.4%] flex w-[5.6%] flex-col justify-around py-1">
            {perforations.map((_, index) => (
              <span
                key={`right-perforation-${index}`}
                className="h-[clamp(0.55rem,1.3vw,0.92rem)] w-full rounded-[0.08rem] border border-black/20 bg-[#efede8]/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
              />
            ))}
          </div>

          <div className="absolute inset-y-[3.3%] left-[13.2%] right-[13.2%] grid grid-rows-4 gap-[1.45%]">
            {photoFrames.map((photos, index) => (
              <PhotoFrame
                key={`photo-frame-${index}`}
                frameNumber={index + 1}
                photos={photos}
              />
            ))}
          </div>

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.06),transparent_8%,transparent_91%,rgba(0,0,0,0.34)),repeating-linear-gradient(0deg,transparent_0,transparent_3px,rgba(255,255,255,0.025)_4px)]" />
        </div>
      </div>
    </div>
  );
}
