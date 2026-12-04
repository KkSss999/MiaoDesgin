import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";

type EmblaParams = Parameters<typeof useEmblaCarousel>;
export type CarouselApi = UseEmblaCarouselType[1];
export type CarouselOptions = NonNullable<EmblaParams[0]>;
export type CarouselPlugin = NonNullable<EmblaParams[1]>;

export type CarouselProps = ComponentProps<"div"> & {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  /** Receives the Embla API once the carousel is ready. */
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextValue = {
  viewport: UseEmblaCarouselType[0];
  api: CarouselApi;
  orientation: "horizontal" | "vertical";
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = use(CarouselContext);
  if (!context) throw new Error("Carousel parts must be used inside <Carousel>.");
  return context;
}

/** A swipeable row or column of slides, driven by Embla. Arrow keys move between slides. */
export function Carousel({
  orientation = "horizontal",
  opts,
  plugins,
  setApi,
  className,
  children,
  onKeyDownCapture,
  ...rest
}: CarouselProps) {
  const [viewport, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const sync = useCallback((embla: NonNullable<CarouselApi>) => {
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
  }, []);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDownCapture?.(event);
    const back = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const forward = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (event.key === back) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === forward) {
      event.preventDefault();
      scrollNext();
    }
  };

  useEffect(() => {
    if (api) setApi?.(api);
  }, [api, setApi]);

  useEffect(() => {
    if (!api) return;
    sync(api);
    api.on("reInit", sync);
    api.on("select", sync);
    return () => {
      api.off("reInit", sync);
      api.off("select", sync);
    };
  }, [api, sync]);

  return (
    <CarouselContext
      value={{ viewport, api, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext }}
    >
      <div
        {...rest}
        role="region"
        aria-roledescription="carousel"
        className={cx("vdc-carousel", className)}
        data-orientation={orientation}
        onKeyDownCapture={onKeyDown}
      >
        {children}
      </div>
    </CarouselContext>
  );
}

export function CarouselContent({ className, ...rest }: ComponentProps<"div">) {
  const { viewport, orientation } = useCarousel();
  return (
    <div ref={viewport} className="vdc-carousel-viewport">
      <div
        {...rest}
        className={cx("vdc-carousel-content", className)}
        data-orientation={orientation}
      />
    </div>
  );
}

export function CarouselItem({ className, ...rest }: ComponentProps<"div">) {
  const { orientation } = useCarousel();
  return (
    <div
      {...rest}
      role="group"
      aria-roledescription="slide"
      className={cx("vdc-carousel-item", className)}
      data-orientation={orientation}
    />
  );
}

type CarouselButtonProps = Partial<ComponentProps<typeof IconButton>>;

export function CarouselPrevious({ className, ...rest }: CarouselButtonProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return (
    <IconButton
      label="Previous slide"
      variant="secondary"
      size="sm"
      {...rest}
      className={cx("vdc-carousel-previous", className)}
      data-orientation={orientation}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
    >
      <ArrowLeft aria-hidden="true" />
    </IconButton>
  );
}

export function CarouselNext({ className, ...rest }: CarouselButtonProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return (
    <IconButton
      label="Next slide"
      variant="secondary"
      size="sm"
      {...rest}
      className={cx("vdc-carousel-next", className)}
      data-orientation={orientation}
      disabled={!canScrollNext}
      onClick={scrollNext}
    >
      <ArrowRight aria-hidden="true" />
    </IconButton>
  );
}
