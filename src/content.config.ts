import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Dosya düzeni:  src/content/yazilar/<dil>/<slug>.md
 * id örneği:     tr/smc-olcum   →   /tr/smc-olcum
 */
const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/yazilar' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    tarih: z.coerce.date(),
    /** Diğer dildeki eşdeğer yazının slug'ı (varsa) — dil değiştirici için. */
    esdeger: z.string().optional(),
    veri: z.string(),
    kapsam: z.string(),
    /** Tek cümlelik sonuç — listede ve künyede gösterilir. */
    sonuc: z.string(),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { yazilar };
