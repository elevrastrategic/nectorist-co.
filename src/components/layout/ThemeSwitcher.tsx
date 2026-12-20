"use client";

import { useTheme } from "@/features/theme/ThemeProvider";
import { themes } from "@/features/theme/themes";
import s from "./layout.module.css";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className={s.themes} role="group" aria-label="Colour theme">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          className={s.themeBtn}
          aria-pressed={theme === t.id}
          aria-label={t.label}
          title={t.label}
          onClick={() => setTheme(t.id)}
        >
          <span className={s.swatch} aria-hidden="true">
            {t.swatch.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
        </button>
      ))}
    </div>
  );
}
