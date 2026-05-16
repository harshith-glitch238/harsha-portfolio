import { useEffect, useState } from "react";

function useHydTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function HeroMeta() {
  const time = useHydTime();
  return (
    <>
      <div className="absolute bottom-24 left-6 lg:left-10 z-[2] flex items-center gap-3 text-white/45">
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <span className="block h-px w-10 bg-white/20" />
        <span className="inline-block size-1.5 animate-breathe rounded-full bg-white/70" />
      </div>
      <div className="absolute bottom-24 right-6 lg:right-10 z-[2] text-right text-white/45">
        <div className="font-mono text-[10px] tracking-[0.3em]">HYD · LOCAL</div>
        <div className="font-mono tabular text-sm text-white/80">{time || "--:--:--"}</div>
      </div>
    </>
  );
}