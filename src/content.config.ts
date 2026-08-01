import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(155),
    date: z.coerce.date(),
    category: z.enum(["limpieza", "arreglos", "organizacion", "cocina-practica"]),
    keywords: z.array(z.string()),
    image: z.string(),
    imageAlt: z.string(),
    readTime: z.number().int().positive(),
    schemaType: z.enum(["HowTo", "Article"]),
  }),
});

export const collections = { articles };
