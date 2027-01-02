import { SITE } from "../content/site";

export type SeoConfig = {
  title: string;
  description?: string;
  path?: string;
};

function setMetaContent(selector: string, value: string) {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    const [, attribute, attributeValue] = selector.match(/\[(.+?)=['"](.+?)['"]\]/) ?? [];
    if (attribute && attributeValue) element.setAttribute(attribute, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export function setSEO({ title, description, path = "/" }: SeoConfig) {
  document.title = title;
  const url = `${SITE.siteUrl}${path}`;

  if (description) setMetaContent("meta[name='description']", description);
  setMetaContent("meta[name='author']", SITE.name);
  setMetaContent("meta[property='og:title']", title);
  setMetaContent("meta[property='og:type']", "website");
  setMetaContent("meta[property='og:url']", url);
  setMetaContent("meta[property='og:site_name']", `${SITE.name} — Portfolio`);
  setMetaContent("meta[property='og:image']", `${SITE.siteUrl}/og.svg`);
  setMetaContent("meta[property='og:image:alt']", `${SITE.name} — ${SITE.title}`);
  setMetaContent("meta[name='twitter:card']", "summary_large_image");
  setMetaContent("meta[name='twitter:title']", title);
  setMetaContent("meta[name='twitter:image']", `${SITE.siteUrl}/og.svg`);
  if (description) {
    setMetaContent("meta[property='og:description']", description);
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
