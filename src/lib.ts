import site from './data/site.json';
import { getCollection } from 'astro:content';

export { site };

export const servicePath = (id: string) => `/${id}/`;
export const postPath = (id: string) => `/tin-tuc/${id}/`;
export const categoryPath = (id: string) => `/tin-tuc/danh-muc/${id}/`;

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}
export async function getPosts() {
  return (await getCollection('posts', (p) => !p.data.draft)).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id),
  );
}
export async function getCategories() {
  return (await getCollection('categories')).sort((a, b) => a.data.order - b.data.order);
}
export const formatDate = (d: Date) =>
  d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });

export const absUrl = (path: string, base: URL | string) => new URL(path, base).toString();

export function orgSchema(base: URL | string) {
  const a = site.address;
  const hasAddress = Boolean(a.street && a.locality);
  const schema: Record<string, unknown> = {
    '@type': hasAddress ? 'LocalBusiness' : 'Organization',
    '@id': absUrl('/#organization', base),
    name: site.brand,
    alternateName: site.brandUpper,
    slogan: site.slogan,
    url: absUrl('/', base),
    logo: absUrl(site.logo, base),
    image: absUrl(site.defaultOgImage, base),
    telephone: site.phones[0].intl,
    contactPoint: site.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.intl,
      contactType: 'customer service',
      areaServed: 'VN',
      availableLanguage: ['vi'],
    })),
    areaServed: site.areas.map((name) => ({ '@type': 'Place', name })),
  };
  if (hasAddress) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      addressCountry: a.country,
    };
  }
  const sameAs = [site.facebook, site.googleBusinessProfileUrl].filter(Boolean);
  if (sameAs.length) schema.sameAs = sameAs;
  return schema;
}

/** 6 dịch vụ chính (main: true) hiển thị trên menu và trang chủ; các trang còn lại là trang tuyến/khu vực. */
export async function getMainServices() {
  return (await getServices()).filter((s) => s.data.main);
}
export async function getRouteServices() {
  return (await getServices()).filter((s) => !s.data.main);
}
