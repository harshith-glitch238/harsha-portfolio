/**
 * Lightweight char/line splitter. Wraps each glyph in a span with a mask parent
 * for clip-reveal animations. Free alternative to GSAP SplitText.
 */
export type SplitResult = {
  chars: HTMLSpanElement[];
  cleanup: () => void;
};

export function splitChars(
  el: HTMLElement,
  opts: { preserveWhitespace?: boolean } = {},
): SplitResult {
  const original = el.innerHTML;
  const text = el.textContent ?? "";
  el.innerHTML = "";
  const chars: HTMLSpanElement[] = [];

  for (const ch of Array.from(text)) {
    if (ch === " ") {
      if (opts.preserveWhitespace) {
        const space = document.createElement("span");
        space.innerHTML = "&nbsp;";
        space.style.display = "inline-block";
        el.appendChild(space);
      } else {
        el.appendChild(document.createTextNode(" "));
      }
      continue;
    }
    const mask = document.createElement("span");
    mask.className = "mask-clip";
    const glyph = document.createElement("span");
    glyph.className = "glyph";
    glyph.textContent = ch;
    mask.appendChild(glyph);
    el.appendChild(mask);
    chars.push(glyph);
  }

  return {
    chars,
    cleanup: () => {
      el.innerHTML = original;
    },
  };
}
