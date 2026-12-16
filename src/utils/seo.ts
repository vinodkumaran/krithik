import { useEffect } from 'react';
import { BASE_URL, getRouteByPath, type BreadcrumbItem } from '../routes';

interface SeoOptions {
  path: string;
  title?: string;
  description?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  additionalSchemas?: object[];
  ogType?: 'website' | 'article';
  publishedTime?: string;
}

function upsertJsonLd(id: string, schema: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}

function buildBreadcrumbSchema(breadcrumbs: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

function buildWebPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.title,
    url: `${BASE_URL}${opts.path}`,
    description: opts.description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Krithik Tours & Travels',
      url: `${BASE_URL}/`,
    },
    publisher: {
      '@type': 'TravelAgency',
      name: 'Krithik Tours & Travels',
      url: `${BASE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/krithik_travels_logo.png`,
      },
    },
    ...(opts.image && {
      image: {
        '@type': 'ImageObject',
        url: opts.image.startsWith('http') ? opts.image : `${BASE_URL}${opts.image}`,
      },
    }),
    breadcrumb: buildBreadcrumbSchema(opts.breadcrumbs),
  };
}

function rememberMeta(selector: string, attr: string, value: string, createAttrs?: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  let created = false;
  if (!el) {
    el = document.createElement('meta');
    if (createAttrs) {
      Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
    created = true;
  }
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => {
    if (created) {
      el!.remove();
    } else if (previous === null) {
      el!.removeAttribute(attr);
    } else {
      el!.setAttribute(attr, previous);
    }
  };
}

function rememberLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  let created = false;
  let previous: string | null = null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
    created = true;
  } else {
    previous = el.getAttribute('href');
  }
  el.setAttribute('href', href);
  return () => {
    if (created) {
      el!.remove();
    } else if (previous === null) {
      el!.removeAttribute('href');
    } else {
      el!.setAttribute('href', previous);
    }
  };
}

export function useSeo(options: SeoOptions) {
  const {
    path,
    title: titleOption,
    description: descriptionOption,
    image,
    breadcrumbs: breadcrumbOption,
    additionalSchemas,
    ogType = 'website',
    publishedTime,
  } = options;

  useEffect(() => {
    const previousTitle = document.title;
    const restore: Array<() => void> = [];
    const route = getRouteByPath(path);
    const title = titleOption ?? route?.title ?? 'Krithik Tours & Travels';
    const description = descriptionOption ?? route?.description ?? '';
    const canonicalUrl = `${BASE_URL}${path}`;
    const imageUrl = image
      ? image.startsWith('http')
        ? image
        : `${BASE_URL}${image}`
      : `${BASE_URL}/krithik_travels_logo.png`;

    document.title = title;
    restore.push(rememberLink('canonical', canonicalUrl));

    restore.push(rememberMeta('meta[name="description"]', 'content', description, { name: 'description' }));
    restore.push(rememberMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', { name: 'robots' }));

    restore.push(rememberMeta('meta[property="og:title"]', 'content', title, { property: 'og:title' }));
    restore.push(rememberMeta('meta[property="og:description"]', 'content', description, { property: 'og:description' }));
    restore.push(rememberMeta('meta[property="og:url"]', 'content', canonicalUrl, { property: 'og:url' }));
    restore.push(rememberMeta('meta[property="og:type"]', 'content', ogType, { property: 'og:type' }));
    restore.push(rememberMeta('meta[property="og:image"]', 'content', imageUrl, { property: 'og:image' }));
    restore.push(rememberMeta('meta[property="og:site_name"]', 'content', 'Krithik Tours & Travels', { property: 'og:site_name' }));

    if (publishedTime) {
      restore.push(rememberMeta('meta[property="article:published_time"]', 'content', publishedTime, { property: 'article:published_time' }));
    }

    restore.push(rememberMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', { name: 'twitter:card' }));
    restore.push(rememberMeta('meta[name="twitter:title"]', 'content', title, { name: 'twitter:title' }));
    restore.push(rememberMeta('meta[name="twitter:description"]', 'content', description, { name: 'twitter:description' }));
    restore.push(rememberMeta('meta[name="twitter:image"]', 'content', imageUrl, { name: 'twitter:image' }));

    const breadcrumbs = breadcrumbOption ?? [
      { name: 'Home', path: '/' },
      { name: title, path },
    ];

    const schemaIds = ['jsonld-breadcrumb', 'jsonld-webpage'];
    upsertJsonLd('jsonld-breadcrumb', buildBreadcrumbSchema(breadcrumbs));
    upsertJsonLd('jsonld-webpage', buildWebPageSchema({
      path,
      title,
      description,
      breadcrumbs,
      image,
    }));

    additionalSchemas?.forEach((schema, i) => {
      const id = `jsonld-extra-${i}`;
      schemaIds.push(id);
      upsertJsonLd(id, schema);
    });

    return () => {
      document.title = previousTitle;
      restore.forEach((undo) => undo());
      schemaIds.forEach((id) => document.getElementById(id)?.remove());
    };
  }, [path, titleOption, descriptionOption, image, breadcrumbOption, additionalSchemas, ogType, publishedTime]);
}
