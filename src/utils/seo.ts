type SeoConfig = {
  title: string;
  description?: string;
  path?: string; // e.g. "/case-studies/arora-configurable-form-engine"
};

const SITE_URL = "https://jitendra-portfolio-ten.vercel.app";

/** Sets the `content` attribute of a meta tag matched by `selector`, creating it if absent. */
function setMetaContent(selector: string, value: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, attrName, attrValue] = selector.match(/\[(.+?)=['"](.+?)['"]\]/) ?? [];
    if (attrName && attrValue) el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export function setSEO({ title, description, path = "/" }: SeoConfig) {
  document.title = title;

  if (description) {
    setMetaContent("meta[name='description']", description);
  }

  const url = `${SITE_URL}${path}`;

  setMetaContent("meta[property='og:title']", title);
  setMetaContent("meta[property='og:type']", "website");
  setMetaContent("meta[property='og:url']", url);
  if (description) {
    setMetaContent("meta[property='og:description']", description);
  }

  setMetaContent("meta[name='twitter:card']", "summary");
  setMetaContent("meta[name='twitter:title']", title);
  if (description) {
    setMetaContent("meta[name='twitter:description']", description);
  }

  let canonical = document.querySelector("link[rel='canonical']");
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);
}
