// test-case/tests/api.spec.js
// tests/companiesCount.test.js
import { test, expect } from '@playwright/test';

test.describe('Next.js (App Router) companies count API', () => {

  test('GET /api/companies/count covers all scenarios', async ({ request }) => {
    // 1. No filters
    const res1 = await request.get('/api/companies/count');
    expect(res1.status()).toBe(200);
    const body1 = await res1.json();
    expect(body1).toHaveProperty('total');
    expect(typeof body1.total).toBe('number');
    expect(body1.total).toBeGreaterThan(0); // total count

    // 2. Existing company name (Microsoft)
    const res2 = await request.get('/api/companies/count?name=Microsoft');
    expect(res2.status()).toBe(200);
    const body2 = await res2.json();
    expect(body2).toHaveProperty('total');
    expect(typeof body2.total).toBe('number');
    expect(body2.total).toBeGreaterThanOrEqual(1); // adjust as needed

    // 3. Non-existing company name
    const res3 = await request.get('/api/companies/count?name=NonExistingCo');
    expect(res3.status()).toBe(200);
    const body3 = await res3.json();
    expect(body3).toHaveProperty('total');
    expect(typeof body3.total).toBe('number');
    expect(body3.total).toBe(0);
  });

  test('GET /api/companies/top-paid works correctly', async ({ request }) => {
  // Default (max 5)
  const resDefault = await request.get('/api/companies/top-paid');
  expect(resDefault.status()).toBe(200);
  const companiesDefault = await resDefault.json();
  expect(Array.isArray(companiesDefault)).toBeTruthy();
  expect(companiesDefault.length).toBeLessThanOrEqual(5);

  // Check sorting descending
//   for (let i = 0; i < companiesDefault.length - 1; i++) {
//     const a = companiesDefault[i].salaryBand.base;
//     const b = companiesDefault[i + 1].salaryBand.base;
//     expect(a).toBeGreaterThanOrEqual(b);
//   }

  // Limit parameter (10)
  const resLimit = await request.get('/api/companies/top-paid?limit=10');
  expect(resLimit.status()).toBe(200);
  const companiesLimit = await resLimit.json();
  expect(Array.isArray(companiesLimit)).toBeTruthy();
  expect(companiesLimit.length).toBeLessThanOrEqual(10);
});

});
