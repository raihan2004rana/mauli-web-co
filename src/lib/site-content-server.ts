import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { INITIAL_SETTINGS } from '@/lib/seed-data';
import { SiteSettings } from '@/lib/types';
import {
  INITIAL_TESTIMONIALS,
  SiteContentData,
  mergeSiteContent,
} from '@/lib/site-content';

export async function getSiteContent(): Promise<SiteContentData> {
  await ensureDbSeeded();
  const col = await getCollection('settings');
  const record = await col.findOne({ key: 'site_content' });
  return mergeSiteContent(record?.value);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  await ensureDbSeeded();
  const col = await getCollection('settings');
  const record = await col.findOne({ key: 'main_settings' });
  const stored = record?.value || {};
  return {
    ...INITIAL_SETTINGS,
    ...stored,
    consultantProfile: {
      ...INITIAL_SETTINGS.consultantProfile!,
      ...(stored.consultantProfile || {}),
    },
    socials: {
      ...INITIAL_SETTINGS.socials,
      ...(stored.socials || {}),
    },
    seo: {
      ...INITIAL_SETTINGS.seo,
      ...(stored.seo || {}),
    },
  };
}

export async function ensureTestimonialsSeeded() {
  await ensureDbSeeded();
  const col = await getCollection('testimonials');
  const count = await col.countDocuments({});
  if (count === 0) {
    for (const item of INITIAL_TESTIMONIALS) {
      await col.insertOne(item);
    }
  }
  return col;
}
