# Toolshop Playwright Tests

End-to-end tests for the [Toolshop demo store](https://practicesoftwaretesting.com/). The project uses Playwright and TypeScript to automate scenarios written in Gherkin. The first scenario verifies that a product added to the shopping cart appears in the cart.

## Tech Stack

- **Playwright Test** for browser automation and assertions
- **TypeScript** for step definitions
- **Playwright-BDD** to run Gherkin scenarios with Playwright
- **Chromium** as the test browser

## Test Coverage

| ID | Scenario | Gherkin | Automation |
| --- | --- | --- | --- |
| `CART-001` | An added product appears in the cart | [Feature file](features/cart.feature) | [Step definitions](steps/cart.steps.ts) |

## Run the Tests

From the repository root, install the project dependencies and Chromium:

```bash
npm ci
npx playwright install chromium
```

Generate the Playwright tests from the Gherkin scenarios and run them:

```bash
npx bddgen && npx playwright test
```

Open the HTML report:

```bash
npx playwright show-report
```