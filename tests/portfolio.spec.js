import { test, expect } from '@playwright/test';

test('프로젝트 상세와 목록을 반복해서 오갈 수 있다', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./');
  const buttons = page.getByRole('button', { name: '이슈 보기' });
  await expect(buttons).toHaveCount(2);
  await expect(page.locator('li img')).toHaveCount(9);
  await expect
    .poll(() =>
      page
        .locator('img')
        .evaluateAll((images) => images.every((img) => img.naturalWidth > 0)),
    )
    .toBe(true);
  for (const index of [0, 1, 0]) {
    await buttons.nth(index).click();
    await expect(
      page.getByRole('heading', {
        name: index === 0 ? '일요시네마' : 'Next.js 써보기',
      }),
    ).toBeVisible();
    await expect(page.locator('code.hljs')).toHaveCount(index === 0 ? 3 : 0);
    await page.getByRole('button', { name: '돌아가기' }).click();
    await expect(buttons).toHaveCount(2);
  }
  expect(errors).toEqual([]);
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
