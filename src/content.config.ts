import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const regions = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/regions' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    epithet: z.string().optional(),
    quote: z.string().optional(),
    globe: z.enum(['earth', 'atlas', 'akupara', 'wastes', 'cosmology']),
    parentRegion: z.string().optional(),
    climate: z.string().optional(),
    terrain: z.string().optional(),
    depthLevel: z.number().min(0).max(4).default(4),
    depthLabel: z.string().default('Earth'),
    order: z.number().default(0),
    relatedCreatures: z.array(z.string()).default([]),
    relatedPeoples: z.array(z.string()).default([]),
    relatedRegions: z.array(z.string()).default([]),
    realWorldConnections: z.array(z.string()).default([]),
    threatLevel: z.enum(['safe', 'low', 'moderate', 'high', 'extreme', 'unknown']).default('unknown'),
    image: z.string().optional(),
  }),
});

const creatures = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/creatures' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    globe: z.enum(['earth', 'atlas', 'akupara', 'wastes']),
    habitat: z.string().optional(),
    physicalDescription: z.string().optional(),
    behavior: z.string().optional(),
    realWorldInspiration: z.string().optional(),
    threatLevel: z.enum(['harmless', 'low', 'moderate', 'high', 'extreme', 'unknown']).default('unknown'),
    order: z.number().default(0),
    relatedCreatures: z.array(z.string()).default([]),
    relatedRegions: z.array(z.string()).default([]),
    relatedPeoples: z.array(z.string()).default([]),
  }),
});

const peoples = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/peoples' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    globe: z.enum(['earth', 'atlas', 'akupara', 'wastes']),
    region: z.string().optional(),
    origins: z.string().optional(),
    physicalCharacteristics: z.string().optional(),
    culture: z.string().optional(),
    technologyLevel: z.string().optional(),
    notableIndividuals: z.array(z.string()).default([]),
    order: z.number().default(0),
    relatedPeoples: z.array(z.string()).default([]),
    relatedRegions: z.array(z.string()).default([]),
    relatedCreatures: z.array(z.string()).default([]),
    isNonHuman: z.boolean().default(false),
  }),
});

const mythology = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/mythology' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    tradition: z.enum(['norse', 'egyptian', 'greek', 'biblical', 'hindu', 'buddhist', 'persian', 'real-world', 'other']),
    btiwElements: z.array(z.string()).default([]),
    realWorldParallels: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/glossary' }),
  schema: z.object({
    title: z.string(),
    shortDefinition: z.string(),
    relatedTerms: z.array(z.string()).default([]),
  }),
});

export const collections = {
  regions,
  creatures,
  peoples,
  mythology,
  glossary,
};