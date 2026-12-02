import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { REGION_IDS } from './data/regiones';

/**
 * Esquema de una ficha de patología.
 * Si a una ficha le falta un campo obligatorio, `npm run build` falla.
 * Las secciones del cuerpo (## Etiología, ## Patogenia…) las comprueba
 * scripts/validar-fichas.mjs.
 */
const referencia = z.object({
  cita: z.string().min(10), // Autor et al. Título. Revista. Año;vol(n):pp.
  pmid: z.string().regex(/^\d{6,9}$/).optional(),
  doi: z.string().optional(),
  url: z.string().url().optional(),
  tipo: z.enum([
    'guía de práctica clínica',
    'consenso',
    'revisión sistemática',
    'metaanálisis',
    'ensayo clínico',
    'cohorte',
    'revisión narrativa',
    'otro',
  ]),
});

const patologias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/patologias' }),
  schema: z.object({
    titulo: z.string(),
    alias: z.array(z.string()).default([]),
    region: z.enum(REGION_IDS),
    resumen: z.string().max(320),
    cie11: z.string().optional(),
    frecuencia: z.enum(['muy frecuente', 'frecuente', 'poco frecuente']),
    nivelEvidencia: z.enum(['alto', 'moderado', 'bajo']),
    revisado: z.coerce.date(),
    banderasRojas: z.array(z.string()).min(1),
    tests: z
      .array(z.object({ nombre: z.string(), utilidad: z.string() }))
      .default([]),
    escalas: z.array(z.string()).default([]),
    referencias: z.array(referencia).min(3),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { patologias };
