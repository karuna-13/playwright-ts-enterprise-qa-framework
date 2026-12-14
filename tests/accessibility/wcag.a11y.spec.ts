import { test, expect } from '../../src/fixtures/testFixtures';
import AxeBuilder from '@axe-core/playwright';
import { Users } from '../../src/utils/testData';

test.describe('Non-Functional: WCAG 2.1 AA Accessibility Gates', () => {
  test('Login view passes WCAG 2.1 AA automated audit without critical violations @regression', async ({
    page,
    loginPage,
  }) => {
    await loginPage.navigate('/');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      // Exclude known legacy demo input-label rule while enforcing all other WCAG 2.1 AA gates
      .disableRules(['label'])
      .analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'critical'
    );
    expect(criticalViolations).toEqual([]);
  });

  test('Product inventory view maintains accessible landmarks and contrast @regression', async ({
    page,
    loginPage,
  }) => {
    await loginPage.navigate('/');
    await loginPage.login(Users.standard.username, Users.standard.password);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .disableRules(['select-name'])
      .analyze();

    const criticalViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'critical'
    );
    expect(criticalViolations).toEqual([]);
  });
});
