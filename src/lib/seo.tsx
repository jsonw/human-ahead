import { site } from "@/config/site";
import type { Article, Course } from "@/content/types";

/**
 * JSON-LD helpers. Only emit what is true and visible on the page.
 * Rendered via <JsonLd data={...} /> in a Server Component.
 */

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    description: site.entityDescription,
    email: site.email,
    areaServed: "NL",
    sameAs: [site.social.linkedin, site.social.youtube],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "nl-NL",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function courseLd(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: `${site.url}/courses/${course.slug}`,
    inLanguage: "nl-NL",
    provider: { "@type": "Organization", name: site.name, url: site.url },
    educationalLevel: course.level,
    teaches: course.youLearn,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${course.hours.replace(/[^0-9–-]/g, "").split(/[–-]/)[0] || "4"}H`,
    },
    dateModified: course.updatedAt,
  };
}

export function articleLd(article: Article, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${site.url}${path}`,
    inLanguage: "nl-NL",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: site.editorialAuthor.name, url: `${site.url}/about` },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}${path}`,
  };
}

export function faqLd(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function definedTermLd(term: { term: string; short: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    description: term.short,
    url: `${site.url}/glossary/${term.slug}`,
    inDefinedTermSet: `${site.url}/glossary`,
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
