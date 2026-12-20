import { tickerItems } from "@/data/content";
import s from "./home.module.css";

export function Ticker() {
  const loop = [...tickerItems, ...tickerItems]; // duplicated for a seamless loop
  return (
    <div className={s.ticker} aria-hidden="true">
      <div className={s.tickerRow}>
        {loop.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}
