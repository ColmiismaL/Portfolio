import { TextEncoder } from 'node:util';
import { test, expect } from '@playwright/test';

test('프로젝트 상세와 목록을 반복해서 오갈 수 있다', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  const buttons = page.getByRole('button', { name: '이슈 보기' });
  const titles = [
    '일요시네마',
    'Next.js 써보기',
    '포트폴리오 리팩토링',
    'Photo to ASCII',
  ];
  await expect(buttons).toHaveCount(titles.length);
  await expect(page.locator('li img')).toHaveCount(9);
  await expect
    .poll(() =>
      page
        .locator('img')
        .evaluateAll((images) => images.every((img) => img.naturalWidth > 0)),
    )
    .toBe(true);
  for (const index of [0, 1, 2, 3, 0]) {
    await buttons.nth(index).click();
    await expect(
      page.getByRole('heading', {
        name: titles[index],
      }),
    ).toBeVisible();
    await expect(page.locator('code.hljs')).toHaveCount([3, 0, 2, 0][index]);
    if (index === 2) {
      await expect(page.getByText(/1,198 KB → 307 KB/)).toBeVisible();
      await expect(
        page.getByRole('link', { name: 'GitHub에서 변경 내역 보기' }),
      ).toHaveAttribute('href', /Portfolio\/commit\/bfa8417/);
    }
    await page.getByRole('button', { name: '돌아가기' }).click();
    await expect(buttons).toHaveCount(titles.length);
  }
  expect(errors).toEqual([]);
});

test('Photo to ASCII의 문자 썸네일과 측정 기준을 확인한다', async ({
  page,
}) => {
  await page.goto('./');
  await page.getByRole('button', { name: '이슈 보기' }).last().click();
  const article = page.getByRole('article');
  await expect(article).toContainText('54개');
  await expect(article).toContainText('압축 전 UTF-8');
  await expect(article).toContainText('3,686,958바이트에서 72,414바이트');
  await expect(article).toContainText('98.04%');
  const thumbnail = await article.getByRole('img').innerText();
  const lines = thumbnail.split('\n');
  expect(lines).toHaveLength(22);
  expect(lines.every((line) => line.length === 60)).toBe(true);
  expect(new TextEncoder().encode(thumbnail)).toHaveLength(1341);
});

test('안내 문구는 6초 뒤 사라진다', async ({ page }) => {
  await page.clock.install();
  await page.goto('./');
  const popup = page.getByText('How to Use');
  await expect(popup).toBeVisible();
  await page.clock.fastForward(6000);
  await expect(popup).toHaveCount(0);
});

test('일요시네마 미리보기는 마우스를 따라가고 다시 진입하면 바뀐다', async ({
  page,
}) => {
  await page.route('https://user-images.githubusercontent.com/**', (route) =>
    route.abort(),
  );
  await page.goto('./');
  const title = page.getByText('일요시네마', { exact: true });
  const poster = title.locator('span');
  await expect(poster).toBeHidden();
  await title.hover({ position: { x: 5, y: 5 } });
  const bounds = await title.boundingBox();
  const preview = await poster.boundingBox();
  expect(preview.x).toBeCloseTo(Math.floor(bounds.x + 5) + 15, 0);
  expect(preview.y).toBeCloseTo(Math.floor(bounds.y + 5) + 15, 0);
  await expect(poster).toHaveCSS('background-image', /268938150/);
  await page.mouse.move(0, 0);
  await expect(poster).toBeHidden();
  await title.hover();
  await expect(poster).toHaveCSS('background-image', /268938130/);
});
