import s from "./ui.module.css";

export function Chip({ children }: { children: React.ReactNode }) {
  return <li className={s.chip}>{children}</li>;
}
