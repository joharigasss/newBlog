import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

export async function GET() {
  const yasai = await getCollection('yasai');
  const howto = await getCollection('howto');
  const log = await getCollection('log');
  const items = [...yasai, ...howto, ...log]
    .filter((e) => !('draft' in e.data && e.data.draft))
    .sort(
      (a, b) =>
        b.data.datePublished.valueOf() - a.data.datePublished.valueOf(),
    )
    .slice(0, 40)
    .map((entry) => {
      let link = '/';
      if (entry.collection === 'yasai') link = `/yasai/${entry.id}/`;
      else if (entry.collection === 'howto') link = `/howto/${entry.id}/`;
      else if (entry.collection === 'log') {
        const d = entry.data.datePublished;
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const slug = entry.id.split('/').pop();
        link = `/log/${yyyy}/${mm}/${slug}/`;
      }
      return {
        title: entry.data.title,
        description: entry.data.description,
        pubDate: entry.data.datePublished,
        link,
      };
    });

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: SITE.url,
    items,
    customData: `<language>ja</language>`,
  });
}
