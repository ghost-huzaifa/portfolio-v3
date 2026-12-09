const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const assert = require("node:assert/strict");

const ROOT = join(__dirname, "..");
const html = readFileSync(join(ROOT, "index.html"), "utf8");
const { ENCODED_USER, ENCODED_DOMAIN, rot13, initEmailReveal } = require("../email.js");

function createMockElement(tagName) {
  const classes = new Set();
  const attrs = {};
  const children = [];
  const listeners = {};
  return {
    tagName: tagName.toUpperCase(),
    href: "",
    className: "",
    textContent: "",
    children,
    classList: {
      toggle: (cls, force) => {
        if (force === undefined) {
          if (classes.has(cls)) classes.delete(cls);
          else classes.add(cls);
        } else if (force) {
          classes.add(cls);
        } else {
          classes.delete(cls);
        }
      },
      contains: (cls) => classes.has(cls),
    },
    setAttribute: (k, v) => {
      attrs[k] = String(v);
    },
    getAttribute: (k) => attrs[k],
    addEventListener: (ev, cb) => {
      listeners[ev] = listeners[ev] || [];
      listeners[ev].push(cb);
    },
    click: () => {
      for (const cb of listeners.click || []) cb();
    },
    replaceChildren: (...nodes) => {
      children.length = 0;
      children.push(...nodes);
    },
  };
}

test("rot13 decodes obfuscated email back to muhammadhuzaifa2955@gmail.com", () => {
  const decoded = `${rot13(ENCODED_USER)}@${rot13(ENCODED_DOMAIN)}`;
  assert.equal(decoded, "muhammadhuzaifa2955@gmail.com");
  assert.equal(rot13(decoded), `${ENCODED_USER}@${ENCODED_DOMAIN}`);
});

test("email button reveals mailto link safely and toggles accessibility state", () => {
  const button = createMockElement("button");
  button.setAttribute("aria-expanded", "false");
  const container = createMockElement("div");
  container.setAttribute("aria-hidden", "true");

  const mockDoc = {
    getElementById: (id) => {
      if (id === "iemail") return button;
      if (id === "demail") return container;
      return null;
    },
    createElement: (tag) => createMockElement(tag),
  };

  initEmailReveal(mockDoc);
  assert.equal(container.classList.contains("is-visible"), false);

  button.click();
  assert.equal(container.classList.contains("is-visible"), true);
  assert.equal(button.getAttribute("aria-expanded"), "true");
  assert.equal(container.getAttribute("aria-hidden"), "false");

  const link = container.children.find((node) => node.tagName === "A");
  assert.ok(link, "Expected an <a> element inside #demail");
  assert.equal(link.href, "mailto:muhammadhuzaifa2955@gmail.com");
  assert.equal(link.textContent, "muhammadhuzaifa2955@gmail.com");

  button.click();
  assert.equal(container.classList.contains("is-visible"), false);
  assert.equal(button.getAttribute("aria-expanded"), "false");
  assert.equal(container.getAttribute("aria-hidden"), "true");
});

test("HTML has single h1, non-skipping headings, unique IDs, and valid internal targets", () => {
  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  assert.equal(headings.filter((h) => h === 1).length, 1, "Must have exactly one <h1>");
  assert.equal(headings[0], 1);
  for (let i = 1; i < headings.length; i += 1) {
    assert.ok(
      headings[i] <= headings[i - 1] + 1,
      `Heading level skipped from h${headings[i - 1]} to h${headings[i]}`,
    );
  }

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const idSet = new Set(ids);
  assert.equal(ids.length, idSet.size, "Duplicate ID found in index.html");

  const internalHrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const target of internalHrefs) {
    assert.ok(idSet.has(target), `Internal link #${target} has no matching id`);
  }
});

test("all local assets exist on disk and images specify dimensions, alt, and priority", () => {
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  assert.ok(imgTags.length >= 10, "Expected header, timeline, card, and project images");

  for (const tag of imgTags) {
    const srcMatch = tag.match(/\bsrc="([^"]+)"/);
    assert.ok(srcMatch, `Image missing src: ${tag}`);
    const src = srcMatch[1];
    assert.ok(existsSync(join(ROOT, src)), `Missing local asset file: ${src}`);
    assert.match(tag, /\balt="/, `Image missing alt attribute: ${tag}`);
    assert.match(tag, /\bwidth="\d+"/, `Image missing width attribute: ${tag}`);
    assert.match(tag, /\bheight="\d+"/, `Image missing height attribute: ${tag}`);
  }

  const heroImg = imgTags.find((tag) => tag.includes("assets/portrait-suit.jpg"));
  assert.ok(heroImg, "Hero portrait image must exist");
  assert.match(heroImg, /\bfetchpriority="high"/);
  assert.doesNotMatch(heroImg, /\bloading="lazy"/);
});

test("enforces Master Scholarship Profile factual guardrails and omits private/removed claims", () => {
  assert.match(html, /3\.94\s*\/\s*4\.00/);
  assert.doesNotMatch(html, /3\.97/);
  assert.doesNotMatch(
    html,
    /2023<\/span>\s*<b>Prime Minister/,
    "Do not attach an unverified year to the Prime Minister's Youth Programme Laptop award",
  );

  const forbidden = [
    /70[–-]80%/i,
    /80%\s*reduction/i,
    /HIPAA\s+certif/i,
    /ScholarPeer/i,
    /Roman\s+Urdu\s+corpus/i,
    /\+92\s*333/,
    /29\s+May\s+2005/i,
    /asif@pieas\.edu\.pk/i,
    /ijazhussain@pieas\.edu\.pk/i,
    /AI\s+Agents\s+and\s+Software\s+Solutions/i,
  ];
  for (const pattern of forbidden) {
    assert.doesNotMatch(html, pattern, `Forbidden or sensitive string matched: ${pattern}`);
  }

  const flatHtml = html.replace(/\s+/g, " ");
  assert.match(flatHtml, /Hybrid Multi-Agent Framework for Enterprise Web Application Generation/);
  assert.match(flatHtml, /Opinion Term Extraction in Urdu Using Class-Weighted Multilingual BERT/);
  assert.match(flatHtml, /A Survey of the Recent Foundation Models Based on Their Architectural and Learning Strategies/);
});
