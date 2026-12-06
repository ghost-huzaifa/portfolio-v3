(() => {
  const ENCODED_USER = "zhunzznquhmnvsn2955";
  const ENCODED_DOMAIN = "tznvy.pbz";

  /**
   * Decodes a ROT13-obfuscated ASCII string.
   * @param {string} message
   * @returns {string}
   */
  function rot13(message) {
    return message.replace(/[a-z]/gi, (letter) => {
      const base = letter <= "Z" ? 65 : 97;
      return String.fromCharCode(((letter.charCodeAt(0) - base + 13) % 26) + base);
    });
  }

  /**
   * Builds the revealed email DOM inside `#demail` without raw HTML injection.
   * @param {Document} doc
   * @param {HTMLElement} container
   * @param {string} address
   */
  function renderEmail(doc, container, address) {
    const link = doc.createElement("a");
    link.href = `mailto:${address}`;
    link.textContent = address;

    const note = doc.createElement("span");
    note.className = "email-note";
    note.textContent =
      "Happy to hear about research collaborations, graduate opportunities, and AI systems engineering.";

    container.replaceChildren(link, doc.createElement("br"), note);
  }

  /**
   * Attaches the click handler that toggles the obfuscated email block.
   * @param {Document} doc
   */
  function initEmailReveal(doc = typeof document !== "undefined" ? document : null) {
    if (!doc) return;
    const button = doc.getElementById("iemail");
    const container = doc.getElementById("demail");
    if (!button || !container) return;

    let isShown = false;
    let isRendered = false;

    button.addEventListener("click", () => {
      if (!isRendered) {
        const address = `${rot13(ENCODED_USER)}@${rot13(ENCODED_DOMAIN)}`;
        renderEmail(doc, container, address);
        isRendered = true;
      }
      isShown = !isShown;
      container.classList.toggle("is-visible", isShown);
      container.setAttribute("aria-hidden", String(!isShown));
      button.setAttribute("aria-expanded", String(isShown));
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => initEmailReveal(document), {
        once: true,
      });
    } else {
      initEmailReveal(document);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      ENCODED_USER,
      ENCODED_DOMAIN,
      rot13,
      initEmailReveal,
    };
  }
})();
