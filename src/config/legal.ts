import contacts from '@/data/contacts.json';

// TODO: Заполнить реальными реквизитами оператора после получения данных
export const legal = {
  status: 'Самозанятый Савин Василий Вячеславович',
  inn: '025607975761',
  address: 'г. Белорецк, ул. Пушкина д.44, кв. 24',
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
