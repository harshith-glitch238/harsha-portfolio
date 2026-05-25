import { useEffect } from "react";
import { initLenis, destroyLenis } from "../../lib/lenis";
import { registerMotion } from "../../lib/motion";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerMotion();
    initLenis();
    return () => destroyLenis();
  }, []);

  return <>{children}</>;
}
