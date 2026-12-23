// src/config/seo.ts
import rawSeo from '@/data/seo.json';
import { SeoSchema } from '@/validators/schemas';
import type { Seo } from '@/validators/schemas';

// Парсим с проверкой — если невалидно, выбросит ошибку при старте
const parsed = SeoSchema.safeParse(rawSeo);

if (!parsed.success) {
  console.error('❌ Ошибка валидации seo.json:');
  parsed.error.issues.forEach((err) => {
    console.error(`  ${err.path.join('.')}: ${err.message}`);
  });
  throw new Error('Неверная структура seo.json');
}

export const seo: Seo = parsed.data;
export default seo;
