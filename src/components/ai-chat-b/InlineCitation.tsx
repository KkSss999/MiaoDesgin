import { createContext, use, useEffect, useState, type ComponentProps } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Badge } from "../feedback/Badge";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "../display/Carousel";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../overlay/HoverCard";

const CarouselStateContext = createContext<{ api: CarouselApi } | null>(null);

function useCarouselState() {
  const value = use(CarouselStateContext);
  if (!value) throw new Error("Carousel parts must be used inside <InlineCitationCarousel>.");
  return value;
}

/** Wraps the cited text and its citation badge. */
export function InlineCitation({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-inline-citation", className)} />;
}

export function InlineCitationText({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-inline-citation-text", className)} />;
}

/** The hover card that opens from the citation badge. */
export function InlineCitationCard(props: ComponentProps<typeof HoverCard>) {
  return <HoverCard openDelay={0} closeDelay={0} {...props} />;
}

export type InlineCitationCardTriggerProps = ComponentProps<typeof Badge> & {
  /** Source URLs. The badge shows the first host and "+N" for the rest. */
  sources: string[];
};

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function InlineCitationCardTrigger({
  sources,
  className,
  ...rest
}: InlineCitationCardTriggerProps) {
  const first = sources[0];
  return (
    <HoverCardTrigger asChild>
      <Badge
        variant="secondary"
        {...rest}
        tabIndex={0}
        className={cx("vdc-inline-citation-trigger", className)}
      >
        {first ? hostOf(first) : "unknown"}
        {sources.length > 1 ? ` +${sources.length - 1}` : null}
      </Badge>
    </HoverCardTrigger>
  );
}

export function InlineCitationCardBody({
  className,
  ...rest
}: ComponentProps<typeof HoverCardContent>) {
  return <HoverCardContent {...rest} className={cx("vdc-inline-citation-body", className)} />;
}

export function InlineCitationCarousel({
  className,
  children,
  ...rest
}: ComponentProps<typeof Carousel>) {
  const [api, setApi] = useState<CarouselApi>();
  return (
    <CarouselStateContext value={{ api }}>
      <Carousel {...rest} setApi={setApi} className={cx("vdc-inline-citation-carousel", className)}>
        {children}
      </Carousel>
    </CarouselStateContext>
  );
}

export function InlineCitationCarouselContent(props: ComponentProps<typeof CarouselContent>) {
  return <CarouselContent {...props} />;
}

export function InlineCitationCarouselItem({
  className,
  ...rest
}: ComponentProps<typeof CarouselItem>) {
  return <CarouselItem {...rest} className={cx("vdc-inline-citation-item", className)} />;
}

export function InlineCitationCarouselHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-inline-citation-header", className)} />;
}

/** "2/5": the current slide out of the total. */
export function InlineCitationCarouselIndex({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  const { api } = useCarouselState();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);
  return (
    <div {...rest} className={cx("vdc-inline-citation-index", className)}>
      {children ?? `${current}/${count}`}
    </div>
  );
}

type NavButtonProps = Partial<ComponentProps<typeof IconButton>>;

export function InlineCitationCarouselPrev({ onClick, ...rest }: NavButtonProps) {
  const { api } = useCarouselState();
  return (
    <IconButton
      label="Previous source"
      size="sm"
      {...rest}
      onClick={(event) => {
        api?.scrollPrev();
        onClick?.(event);
      }}
    >
      <ArrowLeft aria-hidden="true" />
    </IconButton>
  );
}

export function InlineCitationCarouselNext({ onClick, ...rest }: NavButtonProps) {
  const { api } = useCarouselState();
  return (
    <IconButton
      label="Next source"
      size="sm"
      {...rest}
      onClick={(event) => {
        api?.scrollNext();
        onClick?.(event);
      }}
    >
      <ArrowRight aria-hidden="true" />
    </IconButton>
  );
}

export type InlineCitationSourceProps = Omit<ComponentProps<"div">, "title"> & {
  title?: string;
  url?: string;
  description?: string;
};

export function InlineCitationSource({
  title,
  url,
  description,
  className,
  children,
  ...rest
}: InlineCitationSourceProps) {
  return (
    <div {...rest} className={cx("vdc-inline-citation-source", className)}>
      {title ? <h4 className="vdc-inline-citation-source-title">{title}</h4> : null}
      {url ? <p className="vdc-inline-citation-source-url">{url}</p> : null}
      {description ? <p className="vdc-inline-citation-source-description">{description}</p> : null}
      {children}
    </div>
  );
}

export function InlineCitationQuote({ className, ...rest }: ComponentProps<"blockquote">) {
  return <blockquote {...rest} className={cx("vdc-inline-citation-quote", className)} />;
}
