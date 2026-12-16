import i18n from "./i18n";

const translatableAttributes = ["alt", "aria-label", "placeholder", "title"];
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const englishKeys = new Map(
  Object.keys(i18n.getResourceBundle("en", "translation")).map((key) => [
    key.toLocaleLowerCase(),
    key,
  ]),
);

const interpolatedMessages = [
  {
    pattern: /^Enter the 6-digit code sent to (.+)\.$/,
    key: "Enter the 6-digit code sent to {{email}}.",
    variable: "email",
  },
  {
    pattern: /^Good day, (.+)! 👋$/,
    key: "Good day, {{name}}! 👋",
    variable: "name",
  },
  {
    pattern: /^Welcome, (.+)! 👋$/,
    key: "Welcome, {{name}}! 👋",
    variable: "name",
  },
  {
    pattern: /^Welcome, (.+)$/,
    key: "Welcome, {{name}}",
    variable: "name",
  },
];

const dynamicPriceMessages = [
  {
    pattern: /^₹([\d,]+(?:\.\d+)?) \/ (acre|day|hour)$/,
    key: (unit) => `₹{{price}} / ${unit}`,
  },
  {
    pattern: /^₹([\d,]+(?:\.\d+)?) per (acre|day|hour)$/,
    key: (unit) => `₹{{price}} per ${unit}`,
  },
];

function translate(source, language) {
  for (const message of dynamicPriceMessages) {
    const match = source.match(message.pattern);
    if (match) {
      return i18n.t(message.key(match[2]), {
        lng: language,
        price: match[1],
        defaultValue: source,
      });
    }
  }

  for (const message of interpolatedMessages) {
    const match = source.match(message.pattern);
    if (match) {
      return i18n.t(message.key, {
        lng: language,
        [message.variable]: match[1],
        defaultValue: source,
      });
    }
  }

  const key = englishKeys.get(source.toLocaleLowerCase()) || source;
  return i18n.t(key, { lng: language, defaultValue: source });
}

function translateTextNode(node, language, originalText) {
  const current = node.nodeValue;
  const match = current.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match || !match[2]) return;

  const previous = originalText.get(node);
  const source =
    previous &&
    (previous.source === match[2] || previous.translations.has(match[2]))
      ? previous.source
      : match[2];
  const translated = translate(source, language);
  const next = `${match[1]}${translated}${match[3]}`;

  const translations =
    previous && source === previous.source ? previous.translations : new Set([source]);
  translations.add(translated);
  originalText.set(node, { source, translations });
  if (current !== next) node.nodeValue = next;
}

function translateAttributes(element, language, originalAttributes) {
  translatableAttributes.forEach((attribute) => {
    if (!element.hasAttribute(attribute)) return;

    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }

    const current = element.getAttribute(attribute);
    const previous = originals.get(attribute);
    const source =
      previous &&
      (previous.source === current || previous.translations.has(current))
        ? previous.source
        : current;
    const translated = translate(source, language);

    const translations =
      previous && source === previous.source ? previous.translations : new Set([source]);
    translations.add(translated);
    originals.set(attribute, { source, translations });
    if (current !== translated) element.setAttribute(attribute, translated);
  });
}

function translateTree(root, language, originalText, originalAttributes) {
  if (root.nodeType === Node.ELEMENT_NODE) {
    translateAttributes(root, language, originalAttributes);

    const elementWalker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let element = elementWalker.nextNode();
    while (element) {
      translateAttributes(element, language, originalAttributes);
      element = elementWalker.nextNode();
    }
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest(
        "script, style, noscript, textarea, input, [contenteditable='true']",
      )
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    },
  });

  let node = walker.nextNode();
  while (node) {
    translateTextNode(node, language, originalText);
    node = walker.nextNode();
  }
}

export function syncLanguageOnDocument() {
  const translateDocument = () => {
    const language = i18n.resolvedLanguage || i18n.language;
    document.documentElement.lang = language;
    document.querySelectorAll(".language-select").forEach((select) => {
      select.value = language;
    });
    translateTree(document.body, language, originalText, originalAttributes);
  };

  const observer = new MutationObserver((records) => {
    const language = i18n.resolvedLanguage || i18n.language;
    records.forEach((record) => {
      if (record.type === "characterData") {
        translateTextNode(record.target, language, originalText);
      } else if (record.type === "attributes") {
        translateAttributes(record.target, language, originalAttributes);
      } else {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            translateTextNode(node, language, originalText);
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateTree(node, language, originalText, originalAttributes);
          }
        });
      }
    });
  });

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: translatableAttributes,
    characterData: true,
    childList: true,
    subtree: true,
  });
  i18n.on("languageChanged", translateDocument);
  translateDocument();

  return () => {
    observer.disconnect();
    i18n.off("languageChanged", translateDocument);
  };
}
