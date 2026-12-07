# Playwright Learnings

A hands-on Playwright and TypeScript learning repository covering browser automation, test annotations, code generation, browser contexts, and locators.

## Chapter 01: Playwright Basics

![Playwright Basics](docs/images/chapter-01-basics.png)

Introduces a basic Playwright test, navigation, and page assertions. It demonstrates how to open a web page and verify its title.

```powershell
npx playwright test tests/01_Playwright_Basics
```

## Chapter 02: Test Annotations

![Test Annotations](docs/images/chapter-02-annotations.png)

Demonstrates `skip`, `only`, `fail`, `fixme`, and `slow` annotations. It also shows how tests can change behavior for a specific browser or timeout.

```powershell
npx playwright test tests/02_Test_Annotations
```

## Chapter 03: Playwright Codegen

![Playwright Codegen](docs/images/chapter-03-codegen.png)

Records browser interactions and converts them into Playwright TypeScript actions such as navigation, click, fill, and assertions.

```powershell
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
npx playwright test tests/03_Playwright_Codegen --headed
```

## Chapter 04: Browser, Context, and Page

![Browser Context and Page](docs/images/chapter-04-browser-context-page.png)

Explores Playwright's browser hierarchy: browser process, browser context, page/tab, and cleanup in reverse order.

```powershell
npx playwright test tests/04_BCP_Browser_BrowserContext_Page
```

## Chapter 05: Locator Commands

![Locator Commands](docs/images/chapter-05-locators.png)

Covers navigation, locator strategies, CSS selectors, form filling, click actions, waits, error text retrieval, and assertions.

```powershell
npx playwright test tests/05_Locator_Commands --headed
```

## Setup

```powershell
npm install
npx playwright install
```

## Run the Full Suite

```powershell
npx playwright test
```

Run one Chromium test by name:

```powershell
npx playwright test tests/05_Locator_Commands/10_Project_VWO.spec.ts --project=chromium --headed
```

## Generate and View the HTML Report

```powershell
npx playwright show-report
```
