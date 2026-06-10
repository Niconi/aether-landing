/**
 * Lightweight text splitter — wraps characters / words in spans so GSAP
 * can stagger them. Avoids the GSAP SplitText plugin dependency.
 */
export type SplitMode = "chars" | "words";

export function splitText(el: HTMLElement, mode: SplitMode = "chars") {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.textContent = "";

  const words = text.split(" ");
  const targets: HTMLElement[] = [];

  words.forEach((word, wi) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "split-word";
    wordSpan.setAttribute("aria-hidden", "true");

    if (mode === "words") {
      wordSpan.textContent = word;
      targets.push(wordSpan);
    } else {
      for (const ch of word) {
        const charSpan = document.createElement("span");
        charSpan.className = "split-char";
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
        targets.push(charSpan);
      }
    }

    el.appendChild(wordSpan);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
  });

  return targets;
}
