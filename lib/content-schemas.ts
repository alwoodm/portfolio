import { z } from 'zod';

import type { AboutContent } from '@/lib/about';
import type { CareerContent } from '@/lib/career';
import type { ContactContent } from '@/lib/contact';
import type { HomeContent } from '@/lib/home';
import type { ProjectsContent } from '@/lib/projects';
import type { SeoContent } from '@/lib/seo';
import type { SkillsContent } from '@/lib/skills';

const text = z.string();
// The dashboard sends null when an optional field is left empty
const optionalText = text.nullish();

const iconItem = z.object({ label: text, iconId: text, level: optionalText });
const infoBlock = z.object({
  label: text,
  iconId: text,
  value: text.optional(),
  items: z.array(iconItem).optional(),
});

const home = z.object({
  intro: text,
  // The home page needs at least one letter to show the name
  name: text.trim().min(1),
  role: text,
  roles: z.array(text),
  social: z.object({ linkedin: text, github: text }),
}) satisfies z.ZodType<HomeContent>;

const about = z.object({
  badge: text,
  title: text,
  description: text,
  hobbies: z.object({ title: text, subtitle: text, items: z.array(iconItem) }),
  languages: infoBlock,
  gender: infoBlock,
  nationality: infoBlock,
}) satisfies z.ZodType<AboutContent>;

const skills = z.object({
  badge: text,
  title: text,
  description: text,
  categories: z.array(
    z.object({ title: text, items: z.array(z.object({ name: text, iconId: text })) }),
  ),
}) satisfies z.ZodType<SkillsContent>;

const career = z.object({
  badge: text,
  title: text,
  description: text,
  timeline: z.array(
    z.object({
      period: text,
      role: text,
      company: text,
      companyUrl: optionalText,
      description: text,
      isActive: z.boolean(),
    }),
  ),
}) satisfies z.ZodType<CareerContent>;

const projects = z.object({
  badge: text,
  title: text,
  description: text,
  items: z.array(
    z.object({
      title: text,
      description: text,
      tags: z.array(text),
      link: optionalText,
      isLive: z.boolean(),
    }),
  ),
}) satisfies z.ZodType<ProjectsContent>;

const contact = z.object({
  badge: text,
  title: text,
  detailsIntro: text,
  email: z.object({ label: text, iconId: text, base64: z.base64() }),
}) satisfies z.ZodType<ContactContent>;

const seo = z.object({
  siteName: text,
  titleTemplate: text,
  defaultTitle: text,
  defaultDescription: text,
  openGraph: z.object({ type: z.literal('website'), locale: text }),
  twitter: z.object({ card: z.enum(['summary', 'summary_large_image', 'app', 'player']) }),
}) satisfies z.ZodType<SeoContent>;

const CONTENT_SCHEMAS = { home, about, skills, career, projects, contact, seo };

export type ContentFile = keyof typeof CONTENT_SCHEMAS;

export const isContentFile = (file: string): file is ContentFile =>
  Object.hasOwn(CONTENT_SCHEMAS, file);

/** Returns a readable problem, or null when the content is safe to save. */
export function findContentError(file: ContentFile, content: unknown) {
  const result = CONTENT_SCHEMAS[file].safeParse(content);
  if (result.success) return null;

  const [issue] = result.error.issues;
  const field = issue.path.join('.');
  return field ? `${field}: ${issue.message}` : issue.message;
}
