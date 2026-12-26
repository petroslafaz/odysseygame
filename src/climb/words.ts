/** Puts words in a box one at a time, so the eye moves along the line. They are
 * all in place from the start (hidden), so the layout never jumps. Whoever asks
 * keeps the time: `at` takes the seconds since the first word, and answers true
 * once they are all up. */
export function unfold(node: Element, words: string) {
  const parts = words.split(/(\s+)/);
  const spans: HTMLSpanElement[] = [];
  node.replaceChildren(
    ...parts.map((w) => {
      if (!w.trim()) return document.createTextNode(w);
      const sp = document.createElement("span");
      sp.textContent = w;
      sp.style.opacity = "0";
      sp.style.transition = "opacity 0.5s ease-out";
      spans.push(sp);
      return sp;
    }),
  );
  // Each word is held for a time that follows the speech: longer words take
  // a little longer, and a comma or full stop leaves a pause. The whole box
  // still takes 1 to 2 seconds, eased in and out.
  const weight = spans.map((sp) => {
    const w = sp.textContent!;
    const len = w.replace(/\W/g, "").length;
    return (
      0.6 +
      Math.min(len, 9) * 0.1 +
      (/[.!?…]["”’)]?$/.test(w) ? 1.6 : /[,;:—–]["”’)]?$/.test(w) ? 0.8 : 0)
    );
  });
  const sum = weight.reduce((a, b) => a + b, 0) || 1;
  const total = Math.min(2, Math.max(1, spans.length * 0.09));
  // Time at which each word appears, as a share of the whole.
  let acc = 0;
  const starts = weight.map((w) => {
    const a = acc / sum;
    acc += w;
    return a;
  });
  let shown = 0;
  return {
    at(seconds: number) {
      // Ease in and out over the line: slow at the start, quicker in the
      // middle, slowing again at the end (half linear, half smoothstep).
      const lin = Math.min(1, seconds / total);
      const share = 0.5 * lin + 0.5 * lin * lin * (3 - 2 * lin);
      while (shown < spans.length && starts[shown] <= share)
        spans[shown++].style.opacity = "1";
      return shown >= spans.length;
    },
    finish() {
      shown = spans.length;
      for (const sp of spans) sp.style.opacity = "1";
    },
  };
}
