# Infinity Search Playwright Tests

This repository contains automated Playwright tests for **Infinity Search Solo**, covering search behavior, advanced search, settings, acceptance flows, security/privacy, and performance.

The tests run against a local Infinity Search instance at `http://127.0.0.1:5000` by default.

## Prerequisites

Install the following tools:

- [Git](https://git-scm.com/)
- Python 3.7 or newer
- [Node.js LTS](https://nodejs.org/) and npm

Verify the installations:

```powershell
git --version
python --version
node --version
npm --version
```

## 1. Clone the repositories

Choose a working directory, then clone both the application and test repository:

```powershell
mkdir infinity-search-testing
cd infinity-search-testing

git clone https://gitlab.com/infinitysearch/infinity-search-solo.git infinity_search_solo
git clone https://github.com/schroedern221/Infinity-Search-Tests-.git playwright-tests
```

## 2. Set up Infinity Search

Open a terminal and enter the application directory:

```powershell
cd infinity-search-testing\infinity_search_solo
```

Create and activate a Python virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install the application dependencies:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Start the application:

```powershell
python wsgi.py
```

Keep this terminal running. Confirm the application is available at:

<http://127.0.0.1:5000>

## 3. Set up Playwright

Open a second terminal and enter the test repository:

```powershell
cd infinity-search-testing\playwright-tests\playwright
```

Install dependencies and Playwright browsers:

```powershell
npm install
npx playwright install
```

## 4. Configure the tests

Create a `.env` file in the `playwright` directory:

```dotenv
BASE_URL=http://127.0.0.1:5000
HEADLESS=true
```

Set `HEADLESS=false` to run tests with a visible browser.

An example environment file is available at [`.env.example`](.env.example).

## 5. Run the tests

From the `playwright` directory:

```powershell
# Run all tests
npm test

# Run all tests with a visible browser
npm run test:headed

# Run all tests in headless mode
npm run test:headless

# Run a specific test file
npx playwright test tests/search/basic_search.spec.ts
```

You can also use the helper script:

```powershell
node run-all-tests.js
```

## Test reports

After a run, open the HTML report:

```powershell
npm run report
```

Test output and failure artifacts are written to:

- `playwright-report/` — HTML report
- `test-results/` — JUnit XML, screenshots, traces, and videos

## Project structure

```text
playwright/
├── pages/                 Page objects for application pages
├── tests/
│   ├── acceptance/        End-to-end workflow tests
│   ├── advanced_search/   Advanced filtering and search tests
│   ├── performance/       Search response-time checks
│   ├── search/            Basic, media, and link search tests
│   ├── security/          Privacy and tracking checks
│   └── settings/          Theme, font, CSS, and blacklist tests
├── fixtures/              Shared test data
├── scripts/               Local setup scripts
├── utils/                 Shared configuration helpers
├── playwright.config.ts   Playwright configuration
└── package.json           npm scripts and dependencies
```

## Continuous integration

The GitHub Actions workflow builds and starts Infinity Search in Docker, creates a temporary test configuration, installs Playwright, and runs the complete test suite on pushes and pull requests to `main`.

The workflow uploads test reports and failure evidence as artifacts. You can also trigger it manually from the **Actions** tab using **Run workflow**.
