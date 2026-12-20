"use client";

import type { JarSize } from "@/types/product";
import s from "./products.module.css";

interface SizePickerProps {
  name: string;
  label: string;
  sizes: JarSize[];
  value: JarSize;
  onChange: (size: JarSize) => void;
}

/** Segmented control for jar size. Uses native radios for accessibility. */
export function SizePicker({ name, label, sizes, value, onChange }: SizePickerProps) {
  return (
    <fieldset className={s.sizes}>
      <legend>{label}</legend>
      {sizes.map((size) => (
        <label key={size}>
          <input type="radio" name={name} value={size} checked={value === size} onChange={() => onChange(size)} />
          <span>{size}</span>
        </label>
      ))}
    </fieldset>
  );
}
