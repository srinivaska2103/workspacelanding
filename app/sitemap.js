import { site } from '../config/site';

export default function sitemap() {
  return site.url ? [{ url: new URL('/', site.url).href }] : [];
}
