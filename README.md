Prerequisites
Install:

Git
Python 3.7+
Node.js LTS
npm
Verify installation:

python --version
node --version
npm --version
git --version
Clone Infinity Search Solo
Navigate to the project root:

cd A:\software_testing\final_project
Clone the application under test:

git clone https://gitlab.com/infinitysearch/infinity-search-solo.git infinity_search_solo
Create Python Environment
Navigate into the application:

cd infinity_search_solo
Create virtual environment:

python -m venv .venv
Activate environment:

.\.venv\Scripts\Activate.ps1
Install dependencies:

pip install -r requirements.txt
Start Infinity Search Solo
While still inside:

cd infinity_search_solo
Run:

python wsgi.py
The application should become available at:

http://127.0.0.1:5000
Leave this terminal running.

Playwright Setup
Open a second terminal.

Navigate to:

cd A:\software_testing\final_project\playwright
Install dependencies:

npm install
Install Playwright browsers:

npx playwright install
Environment Configuration
Create:

playwright/.env
Contents:

BASE_URL=http://127.0.0.1:5000
HEADLESS=false