import { test, expect } from '@playwright/test';

const DOC_PATHS = ['/privacy/', '/consent-pd/', '/consent-ads/', '/offer/', '/cookies/'];

const ANALYTICS_HOSTS = ['mc.yandex.ru'];

test.describe('Юридические документы 152-ФЗ', () => {
  test('все 5 страниц документов возвращают 200', async ({ request }) => {
    for (const path of DOC_PATHS) {
      const response = await request.get(path);
      expect(response.status(), `Страница ${path} должна возвращать 200`).toBe(200);
    }
  });

  test('в подвале главной есть ссылки на все 5 документов', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer[role="contentinfo"]');
    for (const path of DOC_PATHS) {
      await expect(footer.locator(`a[href="${path}"]`)).toHaveCount(1);
    }
  });

  test('форма содержит три отдельных непоставленных чекбокса с активными ссылками', async ({
    page,
  }) => {
    await page.goto('/');
    const form = page.locator('form#contact-form-element');

    for (const id of ['consent-pd', 'consent-ads', 'consent-offer']) {
      const checkbox = form.locator(`input#${id}`);
      await expect(checkbox).toBeVisible();
      await expect(checkbox).not.toBeChecked();
      await expect(form.locator(`label[for="${id}"]`)).toBeVisible();
    }

    // Ссылки на документы активны
    await expect(form.locator(`a[href="/consent-pd/"]`)).toBeVisible();
    await expect(form.locator(`a[href="/privacy/"]`)).toHaveCount(2);
    await expect(form.locator(`a[href="/consent-ads/"]`)).toBeVisible();
    await expect(form.locator(`a[href="/offer/"]`)).toBeVisible();
  });

  test('обязательные чекбоксы помечены required, рекламный — нет', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form#contact-form-element');

    await expect(form.locator('input#consent-pd')).toHaveAttribute('required', '');
    await expect(form.locator('input#consent-offer')).toHaveAttribute('required', '');

    const adsCheckbox = form.locator('input#consent-ads');
    await expect(adsCheckbox).not.toHaveAttribute('required', '');
  });

  test('отправка формы блокируется без отмеченных обязательных чекбоксов', async ({ page }) => {
    await page.goto('/');

    const validWithoutConsent = await page
      .locator('form#contact-form-element')
      .evaluate((form) => (form as HTMLFormElement).checkValidity());
    expect(validWithoutConsent).toBe(false);

    // Отметка только необязательного чекбокса рекламы не должна блокировать отправку
    await page.locator('input#name').fill('Тест');
    await page.locator('input#phone').fill('+7 999 123-45-67');
    await page.locator('input#consent-ads').check();

    const stillInvalid = await page
      .locator('form#contact-form-element')
      .evaluate((form) => (form as HTMLFormElement).checkValidity());
    expect(stillInvalid).toBe(false);

    // С отметкой обязательных чекбоксов форма валидна
    await page.locator('input#consent-pd').check();
    await page.locator('input#consent-offer').check();

    const validWithConsent = await page
      .locator('form#contact-form-element')
      .evaluate((form) => (form as HTMLFormElement).checkValidity());
    expect(validWithConsent).toBe(true);
  });

  test('cookie-баннер виден, содержит кнопки и ссылки на политики', async ({ page }) => {
    await page.goto('/');
    const banner = page.locator('[data-testid="cookie-banner"]');
    await expect(banner).toBeVisible();
    await expect(banner.locator('[data-testid="cookie-accept"]')).toBeVisible();
    await expect(banner.locator('[data-testid="cookie-reject"]')).toBeVisible();
    await expect(banner.locator('a[href="/cookies/"]')).toBeVisible();
    await expect(banner.locator('a[href="/privacy/"]')).toBeVisible();
  });

  test('аналитика не загружается до согласия и загружается после «Принять»', async ({ page }) => {
    const analyticsRequests: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (ANALYTICS_HOSTS.some((host) => url.includes(host))) {
        analyticsRequests.push(url);
      }
    });

    await page.goto('/');
    // Даём время на случайные отложенные запросы
    await page.waitForTimeout(1000);
    expect(analyticsRequests, 'До согласия не должно быть запросов к аналитике').toHaveLength(0);

    await page.locator('[data-testid="cookie-accept"]').click();
    await expect(page.locator('[data-testid="cookie-banner"]')).toBeHidden();

    await expect.poll(() => analyticsRequests.length, { timeout: 10_000 }).toBeGreaterThan(0);
  });

  test('после согласия баннер не показывается при перезагрузке (localStorage)', async ({
    page,
  }) => {
    await page.goto('/');
    await page.locator('[data-testid="cookie-accept"]').click();
    await expect(page.locator('[data-testid="cookie-banner"]')).toBeHidden();

    await page.reload();
    await expect(page.locator('[data-testid="cookie-banner"]')).toBeHidden();

    const consent = await page.evaluate(() => localStorage.getItem('cookieConsent'));
    expect(consent).toBe('accepted');
  });
});
