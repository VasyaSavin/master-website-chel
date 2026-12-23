// src/config/legal.ts
import rawContacts from '@/data/contacts.json';
import rawLegal from '@/data/legal.json';
import { LegalSchema } from '@/validators/schemas';

// Парсим с проверкой — если невалидно, выбросит ошибку при старте
const parsed = LegalSchema.safeParse(rawLegal);

if (!parsed.success) {
  console.error('❌ Ошибка валидации legal.json:');
  parsed.error.issues.forEach((err) => {
    console.error(`  ${err.path.join('.')}: ${err.message}`);
  });
  throw new Error('Неверная структура legal.json');
}

// Email и телефон подставляются из contacts.json — единый источник контактов
export const legal = {
  ...parsed.data,
  email: rawContacts.email,
  phone: rawContacts.phone,
};

export const hasPlaceholders =
  legal.status.includes('заполнить') ||
  legal.inn.includes('заполнить') ||
  legal.address.includes('заполнить') ||
  legal.postalCode.includes('заполнить');
