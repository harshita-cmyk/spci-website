# UCLA Special Patient Care Initiative

Run npm ci and npm run dev with a recent Node.js release (tested on Node 26). Edit src/content.ts for copy, profiles, media paths and destinations. See AUDIT.md for route inventory, screenshots and review items.

Run npm test with Chrome installed. CI uses Playwright Chromium, installed with npx playwright install chromium. The tests start Vite and scan all six routes with axe. Allow Google Calendar access for live embed coverage.

Run npm run build to type-check and create dist. Serve dist at the domain root with unknown page routes falling back to index.html so direct links and reloads work. Fonts and images are local. The calendar and outbound links use external services.
