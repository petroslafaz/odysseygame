/** The strip behind an iPhone's clock.
 *
 * In a browser the page begins below the clock, and Safari paints the strip
 * above it in one flat colour. The only thing it lets show there is a page that
 * has been scrolled up behind it. So on an iPhone the page is this much taller
 * than the glass and stays scrolled by the same amount, and the island is drawn
 * to the very top of it. Everything he reads or presses is placed on the glass
 * as before, below the clock.
 *
 * Safari takes the flat colour from whatever is pinned over the top edge, even
 * once that has faded out. So the layers over the whole island lie on the page
 * here (climb.css) and aren't pinned, and the loading screen is taken away. */
const TALL = 64;
let tall = 0;
/** How much of the island is drawn above the glass, in pixels. */
export const strip = () => tall;
function settle() {
  // The keyboard moves the page itself, so that what is typed can be seen.
  if (tall && !document.activeElement?.matches("textarea, input"))
    scrollTo(0, tall);
}
/** Fits the page. `header` keeps clear of the clock by itself where the page
 * already goes behind it, as it can from the Home Screen. */
export function fitStrip(header: HTMLElement) {
  const behind = parseFloat(getComputedStyle(header).top) > 12;
  tall =
    /iPhone/.test(navigator.userAgent) && innerHeight > innerWidth && !behind
      ? TALL
      : 0;
  const root = document.documentElement;
  root.classList.toggle("strip", tall > 0);
  root.style.setProperty("--strip", `${tall}px`);
  document.body.style.height = tall ? `${innerHeight + tall}px` : "";
  settle();
}
// A tap on the clock scrolls a page to its top.
addEventListener("scroll", settle);
addEventListener("focusout", () => setTimeout(settle));
addEventListener("pageshow", settle);
