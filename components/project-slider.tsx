'use client';

import { useRef, useState } from 'react';

import Image, { type StaticImageData } from 'next/image';

import { cn } from '@/lib/utils';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

import { buttonVariants } from '@/components/ui/button';

const controlClass = 'text-muted-foreground cursor-pointer aria-disabled:pointer-events-none aria-disabled:opacity-40';

export function ProjectSlider({
  title,
  images,
}: {
  title: string;
  images: readonly { src: StaticImageData; label: string }[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const scrollingTo = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number, event: React.MouseEvent) => {
    if (index === current || !images[index] || !track.current) return;
    scrollingTo.current = index;
    setCurrent(index);
    track.current.scrollTo({
      left: index * track.current.clientWidth,
      // detail is 0 for keyboard clicks
      behavior: event.detail === 0 ? 'instant' : 'auto',
    });
  };

  const handleScroll = (event: React.UIEvent<HTMLUListElement>) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    // Safari's bounce scrolls past both ends
    const nearest = Math.min(images.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth)));
    if (scrollingTo.current === null) setCurrent(nearest);
    else if (scrollingTo.current === nearest) scrollingTo.current = null;
  };

  const stopTracking = () => {
    scrollingTo.current = null;
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${title} screenshots`}>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Slides"
        onScroll={handleScroll}
        onPointerDown={stopTracking}
        onWheel={stopTracking}
        className="focus-visible:ring-ring flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-lg outline-none focus-visible:ring-2 motion-safe:scroll-smooth"
      >
        {images.map((image) => (
          <li key={image.label} className="w-full shrink-0 snap-center snap-always">
            <Image
              src={image.src}
              alt={`${title} ${image.label} page`}
              sizes="(min-width: 768px) 720px, 100vw"
              loading="eager"
              className="h-auto w-full"
            />
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-3">
        <ul className="-ml-2 flex flex-wrap">
          {images.map((image, index) => (
            <li key={image.label}>
              <button
                type="button"
                aria-current={index === current}
                onClick={(event) => goTo(index, event)}
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'sm' }),
                  controlClass,
                  'aria-[current=true]:text-foreground decoration-primary decoration-2 underline-offset-6 aria-[current=true]:underline max-sm:px-2 max-sm:text-xs'
                )}
              >
                {image.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden gap-1 sm:flex">
          <button
            type="button"
            aria-label="Previous screenshot"
            aria-disabled={current === 0}
            onClick={(event) => goTo(current - 1, event)}
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), controlClass)}
          >
            <FaChevronLeft aria-hidden className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            aria-disabled={current === images.length - 1}
            onClick={(event) => goTo(current + 1, event)}
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), controlClass)}
          >
            <FaChevronRight aria-hidden className="size-3.5" />
          </button>
        </div>
      </div>

      <p role="status" className="sr-only">
        {images[current].label}, {current + 1} of {images.length}
      </p>
    </div>
  );
}
