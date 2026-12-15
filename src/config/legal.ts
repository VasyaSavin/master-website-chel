import contacts from '@/data/contacts.json';

// TODO: Заполнить реальными реквизитами оператора после получения данных
export const legal = {
  status: 'ЮРИДИЧЕСКИЙ СТАТУС И РЕКВИЗИТЫ (заполнить)',
  inn: 'ИНН (заполнить)',
  address: 'АДРЕС ДЛЯ ПИСЕМ (заполнить)',
  email: contacts.email,
  phone: contacts.phone,
  updatedAt: '15.12.2026',
  docVersions: {
    privacy: '1.0',
    consentPd: '1.0',
    consentAds: '1.0',
    offer: '1.0',
    cookies: '1.0',
  },
} as const;

export const hasPlaceholders =
  legal.status.includes('заполнить') ||
  legal.inn.includes('заполнить') ||
  legal.address.includes('заполнить');
