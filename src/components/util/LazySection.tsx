import { Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { useInView } from "../../hooks/useInView";

type Props = {
  /** A React.lazy() component. Only mounted when the placeholder enters view. */
  load: LazyExoticComponent<ComponentType<Record<string, unknown>>>;
  /** Approx CSS height reserved before the section mounts (prevents CLS). */
  minHeight?: string;
  /** IntersectionObserver rootMargin — preload before user reaches it. */
  rootMargin?: string;
};

/**
 * Defers mounting a heavy section until it scrolls near the viewport.
 * Pairs React.lazy() code-splitting with IntersectionObserver to ensure
 * the chunk request only fires when actually needed.
 */
export function LazySection({ load: Comp, minHeight = "80vh", rootMargin = "600px" }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin });
  return (
    <div ref={ref} style={{ minHeight: inView ? undefined : minHeight }}>
      {inView ? (
        <Suspense fallback={<div style={{ minHeight }} />}>
          <Comp />
        </Suspense>
      ) : null}
    </div>
  );
}
