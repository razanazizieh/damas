import { useEffect } from 'react';
import { FAQ_ITEMS } from '../data/faq';
import { DAMAS_IMAGERY, PLACES } from '../data/places';
import { PROCESS_STEPS, SERVICE_PILLARS } from '../data/services';
import { PROJECTS } from '../data/projects';
import type { Language, PageId, TranslationDictionary } from '../data/types';
import { getDictionary } from '../i18n';
import { buildPath } from '../lib/routing';

interface PageMetaOptions {
  pageId?: PageId;
  lang?: Language;
  title?: string;
  description?: string;
}

function upsertMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(
  selector: string,
  attributes: Record<string, string>
) {
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    document.head.appendChild(link);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    link!.setAttribute(key, value);
  });
}

function resolvePageLabel(
  pageId: PageId | undefined,
  t: TranslationDictionary
): string {
  switch (pageId) {
    case 'venues':
      return t.nav.venues;
    case 'portfolio':
      return t.nav.portfolio;
    case 'services':
      return t.nav.services;
    case 'studio':
      return t.nav.studio;
    case 'atelier':
      return t.nav.atelier;
    case 'privacy':
      return t.footer.privacyLabel;
    case 'terms':
      return t.footer.termsLabel;
    case 'not-found':
      return t.pageMeta['not-found'].title;
    case 'home':
    default:
      return t.brandMark;
  }
}

function resolveWebPageSchemaType(pageId: PageId): string {
  switch (pageId) {
    case 'studio':
      return 'AboutPage';
    case 'atelier':
      return 'ContactPage';
    case 'venues':
    case 'portfolio':
      return 'CollectionPage';
    default:
      return 'WebPage';
  }
}

function toAbsoluteAssetUrl(origin: string, assetPath: string): string {
  return assetPath.startsWith('http') ? assetPath : `${origin}${assetPath}`;
}

export function usePageMeta({
  pageId,
  lang = 'en',
  title,
  description,
}: PageMetaOptions) {
  const t = getDictionary(lang);
  const pageEntry = pageId ? t.pageMeta[pageId] : undefined;
  const resolvedTitle = title ?? pageEntry?.title ?? t.pageMeta.home.title;
  const resolvedDescription =
    description ?? pageEntry?.description ?? t.pageMeta.home.description;
  const locale = lang === 'ar' ? 'ar_SY' : 'en_US';
  const alternateLocale = lang === 'ar' ? 'en_US' : 'ar_SY';
  const siteName = t.brandMark;

  useEffect(() => {
    const activePageId: PageId = pageId ?? 'home';
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.title = resolvedTitle;

    const origin = window.location.origin;
    const homeUrl = `${origin}${buildPath('home', lang)}`;
    const canonicalPath =
      activePageId === 'not-found'
        ? window.location.pathname
        : buildPath(activePageId, lang);
    const canonicalUrl = `${origin}${canonicalPath}`;
    const enAlternateUrl = `${origin}${buildPath(
      activePageId === 'not-found' ? 'home' : activePageId,
      'en'
    )}`;
    const arAlternateUrl = `${origin}${buildPath(
      activePageId === 'not-found' ? 'home' : activePageId,
      'ar'
    )}`;
    const heroImageUrl = toAbsoluteAssetUrl(origin, DAMAS_IMAGERY.hero);

    upsertMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      activePageId === 'not-found'
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertMetaTag(
      'meta[name="description"]',
      'name',
      'description',
      resolvedDescription
    );
    upsertMetaTag(
      'meta[property="og:title"]',
      'property',
      'og:title',
      resolvedTitle
    );
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      resolvedDescription
    );
    upsertMetaTag(
      'meta[property="og:site_name"]',
      'property',
      'og:site_name',
      siteName
    );
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', heroImageUrl);
    upsertMetaTag(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      t.home.heroAlt
    );
    upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', locale);
    upsertMetaTag(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      alternateLocale
    );
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag(
      'meta[name="twitter:title"]',
      'name',
      'twitter:title',
      resolvedTitle
    );
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription
    );
    upsertMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      heroImageUrl
    );
    upsertMetaTag(
      'meta[name="twitter:image:alt"]',
      'name',
      'twitter:image:alt',
      t.home.heroAlt
    );

    upsertLinkTag('link[rel="canonical"]', {
      rel: 'canonical',
      href: canonicalUrl,
    });
    upsertLinkTag('link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: enAlternateUrl,
    });
    upsertLinkTag('link[rel="alternate"][hreflang="ar"]', {
      rel: 'alternate',
      hreflang: 'ar',
      href: arAlternateUrl,
    });
    upsertLinkTag('link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: enAlternateUrl,
    });

    const schemaScript = document.getElementById('damas-structured-data');
    if (schemaScript) {
      const orgId = `${origin}/#organization`;
      const websiteId = `${origin}/#website`;
      const webpageId = `${canonicalUrl}#webpage`;
      const breadcrumbId = `${canonicalUrl}#breadcrumb`;
      const pageLabel = resolvePageLabel(activePageId, t);

      const breadcrumbItems =
        activePageId === 'home'
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: siteName,
                item: homeUrl,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 1,
                name: siteName,
                item: homeUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: pageLabel,
                item: canonicalUrl,
              },
            ];

      const graph: Record<string, unknown>[] = [
        {
          '@type': ['Organization', 'ProfessionalService'],
          '@id': orgId,
          name: siteName,
          alternateName: t.site.alternateBrandMark,
          url: homeUrl,
          image: heroImageUrl,
          description: t.pageMeta.home.description,
          email: t.site.email,
          telephone: t.site.phone,
          knowsLanguage: ['en', 'ar'],
          knowsAbout: [
            'Brand Launches',
            'Official & Diplomatic Receptions',
            'Private Celebrations',
            'Architectural Event Design',
            'Damascus Heritage Venues',
            'Event Production & Hospitality',
          ],
          areaServed: {
            '@type': 'City',
            name: t.site.locality,
          },
          sameAs: t.footer.socialLinks.map((item) => item.href),
          address: {
            '@type': 'PostalAddress',
            streetAddress: t.footer.address,
            addressLocality: t.site.locality,
            addressCountry: t.site.countryCode,
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ],
              opens: '10:00',
              closes: '18:30',
            },
          ],
        },
        {
          '@type': 'WebSite',
          '@id': websiteId,
          name: siteName,
          url: homeUrl,
          description: t.pageMeta.home.description,
          inLanguage: ['en', 'ar'],
          publisher: {
            '@id': orgId,
          },
        },
        {
          '@type': resolveWebPageSchemaType(activePageId),
          '@id': webpageId,
          url: canonicalUrl,
          name: resolvedTitle,
          description: resolvedDescription,
          inLanguage: lang,
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: heroImageUrl,
          },
          isPartOf: {
            '@id': websiteId,
          },
          ...(activePageId === 'studio' ? { about: { '@id': orgId } } : {}),
          ...(activePageId !== 'not-found'
            ? {
                breadcrumb: {
                  '@id': breadcrumbId,
                },
              }
            : {}),
        },
      ];

      if (activePageId !== 'not-found') {
        graph.push({
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: breadcrumbItems,
        });
      }

      if (activePageId === 'venues') {
        graph.push({
          '@type': 'ItemList',
          '@id': `${canonicalUrl}#venues-list`,
          name: t.pageMeta.venues.title,
          numberOfItems: PLACES.length,
          itemListElement: PLACES.map((place, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'EventVenue',
              name: place.copy[lang].name,
              description: `${place.copy[lang].atmosphere}. ${place.copy[lang].specs.layout}. ${place.copy[lang].specs.suitedFor}.`,
              maximumAttendeeCapacity: place.maxGuests,
              image: toAbsoluteAssetUrl(origin, place.image),
              address: {
                '@type': 'PostalAddress',
                addressLocality: t.site.locality,
                addressCountry: t.site.countryCode,
              },
            },
          })),
        });
      }

      if (activePageId === 'portfolio') {
        graph.push({
          '@type': 'ItemList',
          '@id': `${canonicalUrl}#portfolio-list`,
          name: t.pageMeta.portfolio.title,
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'CreativeWork',
              name: project.copy[lang].title,
              description: `${project.copy[lang].summary} ${project.copy[lang].brief}`,
              image: toAbsoluteAssetUrl(origin, project.leadImage),
              keywords: project.copy[lang].scope.join(', '),
              locationCreated: {
                '@type': 'Place',
                name: t.atelier.venueOptions[project.venue] ?? project.venue,
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: t.site.locality,
                  addressCountry: t.site.countryCode,
                },
              },
            },
          })),
        });
      }

      if (activePageId === 'services' || activePageId === 'home') {
        graph.push({
          '@type': 'Service',
          '@id': `${origin}/#curatorial-service`,
          serviceType: t.services.eyebrow,
          name: `${siteName} — ${t.services.eyebrow}`,
          description: t.services.description,
          provider: {
            '@id': orgId,
          },
          areaServed: {
            '@type': 'City',
            name: t.site.locality,
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: t.services.eyebrow,
            itemListElement: SERVICE_PILLARS.map((pillar) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: pillar.copy[lang].title,
                description: pillar.copy[lang].deliverables.join(' · '),
              },
            })),
          },
        });
      }

      if (activePageId === 'services') {
        graph.push({
          '@type': 'HowTo',
          '@id': `${canonicalUrl}#process`,
          name: `${t.services.processBefore}${t.services.processAccent}`,
          step: PROCESS_STEPS.map((step, index) => ({
            '@type': 'HowToStep',
            position: index + 1,
            name: step.copy[lang].title,
            text: step.copy[lang].description,
          })),
        });
      }

      if (activePageId === 'atelier') {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: FAQ_ITEMS.map((faq) => ({
            '@type': 'Question',
            name: faq.copy[lang].question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.copy[lang].answer,
            },
          })),
        });
      }

      const schemaPayload = {
        '@context': 'https://schema.org',
        '@graph': graph,
      };
      schemaScript.textContent = JSON.stringify(schemaPayload);
    }
  }, [
    lang,
    t,
    resolvedTitle,
    resolvedDescription,
    locale,
    alternateLocale,
    siteName,
    pageId,
  ]);
}
