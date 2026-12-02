import { useEffect } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1").replace(/\/+$/, "");

const setMeta = (selector, attribute, value, createTag, createAttribute) => {
  if (!value) return;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(createAttribute, createTag);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

export default function SEOManager() {
  useEffect(() => {
    let active = true;
    const apply = async () => {
      try {
        const response = await fetch(`${API_URL}/seo/`);
        if (!response.ok) return;
        const result = await response.json();
        const seo = result?.seo;
        if (!active || !seo) return;

        if (seo.siteTitle) document.title = seo.siteTitle;
        setMeta('meta[name="description"]', "content", seo.metaDescription, "description", "name");
        setMeta('meta[name="keywords"]', "content", Array.isArray(seo.metaKeywords) ? seo.metaKeywords.join(", ") : "", "keywords", "name");
        setMeta('meta[name="author"]', "content", seo.author, "author", "name");
        setMeta('meta[name="robots"]', "content", `${seo.robotsIndex === false ? "noindex" : "index"},${seo.robotsFollow === false ? "nofollow" : "follow"}`, "robots", "name");

        const ogTitle = seo.ogTitle || seo.siteTitle;
        const ogDescription = seo.ogDescription || seo.metaDescription;
        setMeta('meta[property="og:title"]', "content", ogTitle, "og:title", "property");
        setMeta('meta[property="og:description"]', "content", ogDescription, "og:description", "property");
        setMeta('meta[property="og:type"]', "content", seo.ogType || "website", "og:type", "property");
        setMeta('meta[property="og:image"]', "content", seo.ogImage, "og:image", "property");
        setMeta('meta[name="twitter:card"]', "content", seo.twitterCard || "summary_large_image", "twitter:card", "name");
        setMeta('meta[name="twitter:title"]', "content", ogTitle, "twitter:title", "name");
        setMeta('meta[name="twitter:description"]', "content", ogDescription, "twitter:description", "name");
        setMeta('meta[name="twitter:image"]', "content", seo.ogImage, "twitter:image", "name");
        setMeta('meta[name="twitter:site"]', "content", seo.twitterHandle, "twitter:site", "name");

        if (seo.canonicalUrl) {
          let canonical = document.head.querySelector('link[rel="canonical"]');
          if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
          }
          canonical.href = seo.canonicalUrl;
        }
        if (seo.favicon) {
          let icon = document.head.querySelector('link[rel="icon"]');
          if (!icon) {
            icon = document.createElement("link");
            icon.rel = "icon";
            document.head.appendChild(icon);
          }
          icon.href = seo.favicon;
        }
      } catch (error) {
        // Keep the static index.html metadata if the public SEO endpoint is unavailable.
        console.warn("Public SEO metadata could not be loaded:", error.message);
      }
    };
    apply();
    return () => { active = false; };
  }, []);

  return null;
}
