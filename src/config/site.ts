// src/config/site.ts
import rawSite from '@/data/site.json';
import { SiteSchema } from '@/validators/schemas';
import type { Site } from '@/validators/schemas';

// Парсим с проверкой — если невалидно, выбросит ошибку при старте
const parsed = SiteSchema.safeParse(rawSite);

if (!parsed.success) {
  console.error('❌ Ошибка валидации site.json:');
  parsed.error.issues.forEach((err) => {
    console.error(`  ${err.path.join('.')}: ${err.message}`);
  });
  throw new Error('Неверная структура site.json');
}

export const site: Site = parsed.data;
export default site;
