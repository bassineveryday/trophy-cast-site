import Image from "next/image";

interface ScreenshotItem {
  src: string;
  alt: string;
  label: string;
  comingSoon?: boolean;
}

interface ScreenshotGridProps {
  caption: string;
  images: ScreenshotItem[];
}

export function ScreenshotGrid({ caption, images }: ScreenshotGridProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-copyMuted">{caption}</p>
      {/* Phones: one row you swipe. Stacked, six tall screens added about 4,300 px of scrolling. */}
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3" tabIndex={0} role="region" aria-label={caption}>
        {images.map((image) => (
          <figure
            key={image.src}
            className="section-surface relative w-[70%] shrink-0 snap-center overflow-hidden sm:w-auto rounded-3xl border border-white/5 p-5 text-center"
          >
            {image.comingSoon && (
              <div className="absolute right-0 top-0 z-10 rounded-bl-xl bg-trophyGold px-3 py-1 text-xs font-bold uppercase tracking-wider text-midnight shadow-lg">
                Coming Soon
              </div>
            )}
            <div className="relative">
              <Image
                src={image.src}
                alt={image.alt}
                width={780}
                height={1688}
                className={`mx-auto h-auto w-full max-w-[280px] rounded-2xl border border-white/5 bg-deepPanel ${
                  image.comingSoon ? "opacity-60 grayscale" : ""
                }`}
              />
              {image.comingSoon && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-full bg-midnight/80 px-4 py-2 backdrop-blur-sm">
                    <span className="text-sm font-medium text-trophyGold">In Development</span>
                  </div>
                </div>
              )}
            </div>
            <figcaption className="mt-4 text-sm text-copyMuted">{image.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
