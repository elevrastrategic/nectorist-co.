export const themes = [
  { id: "honey", label: "Honey pop", swatch: ["#ffc83d", "#ff7a59", "#e3d6ff"] },
  { id: "bloom", label: "Berry bloom", swatch: ["#ffa7cf", "#ffd23f", "#c9f0dd"] },
  { id: "midnight", label: "Midnight nectar", swatch: ["#0e0d0c", "#f2b632", "#9d8cff"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const DEFAULT_THEME: ThemeId = "honey";
export const THEME_STORAGE_KEY = "nectorist-theme";

export function isThemeId(value: unknown): value is ThemeId {
  return themes.some((t) => t.id === value);
}

/**
 * Runs before React hydrates so the saved theme is applied on first paint
 * (no flash of the default theme).
 */
export const themeInitScript = `(()=>{try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(${JSON.stringify(themes.map((t) => t.id))}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}})()`;
