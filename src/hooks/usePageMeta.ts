import { useEffect } from "react";

interface PageMetaOptions {
  title: string;
  description: string;
  noIndex?: boolean;
}

const SITE_SUFFIX = "Logicbridge Private Limited";

function setMeta(name: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.name = name;
    document.head.appendChild(element);
  }

  element.content = content;
}

export default function usePageMeta({
  title,
  description,
  noIndex = false,
}: PageMetaOptions) {
  useEffect(() => {
    document.title = title.includes(SITE_SUFFIX)
      ? title
      : `${title} | ${SITE_SUFFIX}`;

    setMeta("description", description);
    setMeta("robots", noIndex ? "noindex, follow" : "index, follow");

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    const path = window.location.pathname === "/" ? "/" : window.location.pathname;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = `https://www.logicbridgesoftware.com${path}`;
  }, [title, description, noIndex]);
}
