import { forwardRef, useImperativeHandle } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";
import { cn } from "../../lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "gradient" | "ghost";
  strength?: number;
};

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(
  ({ variant = "ghost", strength = 0.3, className, children, ...rest }, ref) => {
    const mref = useMagnetic<HTMLButtonElement>(strength);
    useImperativeHandle(ref, () => mref.current as HTMLButtonElement);

    return (
      <button
        ref={mref}
        data-cursor="hover"
        className={cn(
          "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors",
          variant === "gradient"
            ? "text-white shadow-[0_10px_40px_-12px_rgba(232,0,45,0.65)]"
            : "text-white/85 border border-white/15 hover:text-white hover:border-white/30",
          className,
        )}
        {...rest}
      >
        {/* Rounded BG Primary Button */}

        {variant === "gradient" && (
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-grad opacity-90 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          <div className="absolute inset-y-0 -left-1/2 w-1/2 rotate-12 bg-white/10 blur-xl transition-transform duration-700 group-hover:translate-x-[250%]" />
        </div>
      </button>
    );
  },
);
MagneticButton.displayName = "MagneticButton";
