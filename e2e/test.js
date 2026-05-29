/**
 * POMOCSASIEDZKA E2E TESTS
 * =========================
 *
 * Automated end-to-end tests for the PomocSąsiedzka / NeighborHelp prototype.
 * Tests the complete Senior flow (PL) and Volunteer flow (EN),
 * plus language switching and navigation.
 *
 * Prerequisites: Node.js 18+
 *
 * Setup:
 *   cd e2e
 *   npm install
 *
 * Run (headless):
 *   npm test
 *
 * Run (with browser visible):
 *   HEADED=true npm test
 *
 * The server starts automatically on port 3456.
 * Screenshots saved to e2e/screenshots/
 * Report saved to e2e/test-report.json
 */

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

// ─── Test Server ─────────────────────────────────────────────────────────────

const serverModule = require('./server');
const PORT = serverModule.PORT;
const BASE_URL = `http://localhost:${PORT}`;
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');
const TIMEOUT = 15000;

// ─── Test State ──────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;
const failures = [];
const screenshots = [];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function assert(condition, message, stepName) {
  if (condition) {
    passed++;
    console.log(`  ✅ ${stepName}: ${message}`);
  } else {
    failed++;
    failures.push({ step: stepName, message });
    console.log(`  ❌ ${stepName}: ${message}`);
  }
}

async function takeScreenshot(page, name) {
  try {
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, name),
      fullPage: true,
    });
    screenshots.push(name);
  } catch (err) {
    console.log(`  ⚠️  Screenshot failed: ${name} - ${err.message}`);
  }
}

async function waitForServer(url, maxRetries = 30) {
  const http = require('http');
  for (let i = 0; i < maxRetries; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          res.resume();
          resolve();
        });
        req.on('error', reject);
        req.setTimeout(1000, () => { req.destroy(); reject(new Error('timeout')); });
      });
      return;
    } catch {
      await sleep(500);
    }
  }
  throw new Error(`Server at ${url} not ready after ${maxRetries} retries`);
}

// ─── Step Runner ─────────────────────────────────────────────────────────────

async function runStep(page, number, name, fn) {
  process.stdout.write(`  ${number}: ${name}... `);
  try {
    await fn();
    console.log('');
  } catch (err) {
    failed++;
    failures.push({ step: `${number}: ${name}`, message: err.message });
    console.log(`\n  ❌ ${number}: ${name} - ERROR: ${err.message}`);
    try {
      await takeScreenshot(page, `${number.padStart(2, '0')}-error.png`);
    } catch { /* ignore screenshot error on failure */ }
  }
}

// ─── Main Test Runner ────────────────────────────────────────────────────────

async function main() {
  // Ensure screenshots directory exists
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  // Start the server
  console.log('🔧 Starting test server...');
  const server = await serverModule.start();

  // Wait for server to be ready
  console.log('🔧 Waiting for server...');
  await waitForServer(BASE_URL);

  // Launch browser
  const isHeaded = process.env.HEADED === 'true';
  console.log(`🔧 Launching Chromium (headed=${isHeaded})...`);
  const browser = await chromium.launch({
    headless: !isHeaded,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    locale: 'pl-PL',
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();

  // Auto-accept all dialogs (alert, confirm, prompt)
  page.on('dialog', async (dialog) => {
    const msg = dialog.message().substring(0, 80);
    console.log(`    📋 Dialog: "${msg}"`);
    await dialog.accept();
  });

  // Log console errors
  page.on('pageerror', (err) => {
    console.log(`    ⚠️ Page error: ${err.message}`);
  });

  let totalTests = 0;

  try {
    // ═════════════════════════════════════════════════════════════════════
    // SUITE 1: SENIOR FLOW (Polish)
    // ═════════════════════════════════════════════════════════════════════
    console.log('\n' + '='.repeat(60));
    console.log('🧓 SUITE 1: SENIOR FLOW (Polish)');
    console.log('='.repeat(60));

    // --- Step 1: Splash Screen ---
    await runStep(page, '01', 'Splash Screen', async () => {
      // Clear any persisted state for a fresh start
      await page.goto(BASE_URL);
      await page.waitForLoadState('domcontentloaded');
      await page.evaluate(() => {
        localStorage.removeItem('pomoc-lang');
        localStorage.removeItem('pomoc-role');
      });
      await page.reload();
      await page.waitForLoadState('domcontentloaded');

      // Wait for splash page to be active
      await page.waitForSelector('.splash-page.active', { timeout: TIMEOUT });
      await sleep(300); // let animations settle

      const logo = await page.isVisible('.splash-logo');
      const appName = await page.isVisible('.splash-name');
      const tagline = await page.isVisible('.splash-tagline');
      const startBtn = await page.isVisible('[data-action="navigate"][data-screen="language"]');

      await assert(logo, 'Splash logo visible', '01');
      await assert(appName, 'App name visible', '01');
      await assert(tagline, 'Tagline visible', '01');
      await assert(startBtn, '"Rozpocznij" button visible', '01');

      await takeScreenshot(page, '01-splash.png');
    });

    // --- Step 2: Language Selection ---
    await runStep(page, '02', 'Language Selection', async () => {
      // Click "Rozpocznij"
      await page.click('[data-action="navigate"][data-screen="language"]');
      await page.waitForSelector('.lang-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const plCard = await page.isVisible('.lang-card[data-lang="pl"]');
      const enCard = await page.isVisible('.lang-card[data-lang="en"]');
      const continueBtn = await page.isVisible('.lang-continue .md-btn');

      await assert(plCard, 'Polish language card visible', '02');
      await assert(enCard, 'English language card visible', '02');
      await assert(continueBtn, 'Continue button visible', '02');

      // Click Polski (should already be selected by default)
      await page.click('.lang-card[data-lang="pl"]');
      await sleep(300);

      // Wait for re-render after language selection
      await page.waitForSelector('.lang-page.active', { timeout: TIMEOUT });

      // Check that Polski card has selected class
      const plSelected = await page.$eval(
        '.lang-card[data-lang="pl"]',
        (el) => el.classList.contains('selected')
      );
      await assert(plSelected, 'Polish card is selected', '02');

      // Check continue button is not disabled
      const isDisabled = await page.$eval(
        '.lang-continue .md-btn',
        (el) => el.disabled
      );
      await assert(!isDisabled, 'Continue button is enabled', '02');

      await takeScreenshot(page, '02-language-pl.png');
    });

    // --- Step 3: Role Selection ---
    await runStep(page, '03', 'Role Selection', async () => {
      // Click "Kontynuuj"
      await page.click('.lang-continue .md-btn');
      await page.waitForSelector('.role-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const seniorCard = await page.isVisible('.role-card[data-role="senior"]');
      const volunteerCard = await page.isVisible('.role-card[data-role="volunteer"]');

      await assert(seniorCard, 'Senior role card visible', '03');
      await assert(volunteerCard, 'Volunteer role card visible', '03');

      // Click Senior
      await page.click('.role-card[data-role="senior"]');
      await sleep(300);

      await takeScreenshot(page, '03-role-senior.png');
    });

    // --- Step 4: Senior Home ---
    await runStep(page, '04', 'Senior Home', async () => {
      await page.waitForSelector('.senior-home-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const greeting = await page.textContent('.senior-greeting');
      const needHelpBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="task-categories"]'
      );
      const emergencyBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="emergency"]'
      );
      const infoCard = await page.isVisible('.senior-info-card');

      await assert(
        greeting.includes('Zofio'),
        `Greeting visible: "${greeting}"`,
        '04'
      );
      await assert(needHelpBtn, '"Potrzebuję pomocy" button visible', '04');
      await assert(emergencyBtn, '"Nagła sytuacja" button visible', '04');
      await assert(infoCard, 'Volunteer count info card visible', '04');

      await takeScreenshot(page, '04-senior-home.png');
    });

    // --- Step 5: Task Categories ---
    await runStep(page, '05', 'Task Categories', async () => {
      // Click "Potrzebuję pomocy"
      await page.click('[data-action="navigate"][data-screen="task-categories"]');
      await page.waitForSelector('.tasks-page.active', { timeout: TIMEOUT });
      await sleep(400);

      // Check all 6 task cards are visible
      const taskCards = await page.$$('.task-card');
      await assert(taskCards.length === 6, `6 task cards visible (found ${taskCards.length})`, '05');

      // Check confirm button is disabled initially
      const confirmBtn = await page.$('[data-action="confirm-task"]');
      const confirmDisabled = await confirmBtn.getAttribute('disabled');
      const confirmText = await confirmBtn.textContent();
      await assert(
        confirmDisabled === '' || confirmText.includes('Wybierz'),
        `Confirm button initially disabled or shows "${confirmText}"`,
        '05'
      );

      await takeScreenshot(page, '05-tasks.png');
    });

    // --- Step 6: Select Task + Confirm ---
    await runStep(page, '06', 'Select Task + Confirm', async () => {
      // Click "Telewizor" (TV) card
      await page.click('.task-card[data-task="tv"]');
      await sleep(300);

      // Check it's selected
      const tvSelected = await page.$eval(
        '.task-card[data-task="tv"]',
        (el) => el.classList.contains('selected')
      );
      await assert(tvSelected, 'TV card has selected class', '06');

      // Check confirm button text changed
      const confirmBtn = await page.$('[data-action="confirm-task"]');
      const confirmText = await confirmBtn.textContent();
      await assert(
        confirmText.includes('Wybrano'),
        `Confirm button shows "${confirmText}"`,
        '06'
      );

      // Click confirm
      await page.click('[data-action="confirm-task"]');
      await page.waitForSelector('.confirm-page.active', { timeout: TIMEOUT });
      await sleep(500);

      // Assert volunteer info card (Mateusz)
      const volName = await page.textContent('.confirm-volunteer-card .confirm-vol-info h4');
      await assert(
        volName.includes('Mateusz'),
        `Volunteer name "${volName}" visible`,
        '06'
      );

      // Assert details (arrival, location, task)
      const details = await page.$$('.confirm-detail-item');
      await assert(details.length >= 2, `Details items visible (${details.length})`, '06');

      // Assert timer is present
      const timer = await page.isVisible('#timer-display');
      await assert(timer, 'Timer display visible', '06');

      // Let timer tick a couple seconds
      await sleep(2000);

      await takeScreenshot(page, '06-confirmation.png');
    });

    // --- Step 7: Senior Ready ---
    await runStep(page, '07', 'Senior Ready', async () => {
      // Click "Jestem w domu, czekam ✅"
      await page.click('[data-action="senior-ready"]');
      await sleep(400);

      // Wait for re-render with waiting state
      await page.waitForSelector('.confirm-page.active', { timeout: TIMEOUT });

      // Check waiting text
      const pageText = await page.textContent('.confirm-page');
      await assert(
        pageText.includes('Ochotnik jest w drodze'),
        'Waiting message "Ochotnik jest w drodze..." visible',
        '07'
      );

      // Check "Ochotnik dotarł" button
      const arrivedBtn = await page.isVisible('[data-action="volunteer-arrived"]');
      await assert(arrivedBtn, '"Ochotnik dotarł" button visible', '07');

      await takeScreenshot(page, '07-waiting.png');
    });

    // --- Step 8: Volunteer Arrived → Senior Summary ---
    await runStep(page, '08', 'Volunteer Arrived → Summary', async () => {
      // Click "Ochotnik dotarł"
      await page.click('[data-action="volunteer-arrived"]');
      await page.waitForSelector('.senior-summary-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const thanksText = await page.textContent('.senior-summary-page');
      await assert(thanksText.includes('Dziękujemy'), '"Dziękujemy!" text visible', '08');

      // Volunteer info card
      const volCard = await page.isVisible('.ss-vol-card');
      await assert(volCard, 'Volunteer info card visible', '08');

      // Star rating component
      const stars = await page.$$('.ss-star');
      await assert(stars.length === 5, `5 star rating elements visible (found ${stars.length})`, '08');

      await takeScreenshot(page, '08-senior-summary.png');
    });

    // --- Step 9: Submit Rating ---
    await runStep(page, '09', 'Submit Rating', async () => {
      // Click 3rd star (rating=3)
      await page.click('.ss-star[data-rating="3"]');
      await sleep(300);

      // Check 3 stars active
      const activeStars = await page.$$('.ss-star.active');
      await assert(activeStars.length === 3, `3 stars active (found ${activeStars.length})`, '09');

      // Click "Tak, wszystko działa"
      await page.click('[data-action="set-problem-solved"][data-value="yes"]');
      await sleep(200);
      const solvedSelected = await page.$eval(
        '[data-action="set-problem-solved"][data-value="yes"]',
        (el) => el.classList.contains('selected')
      );
      await assert(solvedSelected, '"Yes, everything works" selected', '09');

      // Click "Wyślij ocenę"
      const submitBtn = await page.$('[data-action="submit-rating"]');
      const isSubmitDisabled = await submitBtn.getAttribute('disabled');
      await assert(isSubmitDisabled !== '', 'Submit button is enabled', '09');

      await page.click('[data-action="submit-rating"]');

      // Wait for dialog + navigation back to senior home
      await page.waitForSelector('.senior-home-page.active', { timeout: TIMEOUT });
      await sleep(400);

      await assert(true, 'Returned to senior home after rating', '09');
      await takeScreenshot(page, '09-after-rating.png');
    });

    // --- Step 10: Emergency Flow ---
    await runStep(page, '10', 'Emergency Flow', async () => {
      // Click "Nagła sytuacja"
      await page.click('[data-action="navigate"][data-screen="emergency"]');
      await page.waitForSelector('.emergency-page.active', { timeout: TIMEOUT });
      await sleep(400);

      // Emergency icon pulsing
      const emergencyIcon = await page.isVisible('.emergency-icon');
      await assert(emergencyIcon, 'Emergency icon visible', '10');

      // 3 emergency options
      const emergencyCards = await page.$$('.emergency-action-card');
      await assert(
        emergencyCards.length === 3,
        `3 emergency options visible (found ${emergencyCards.length})`,
        '10'
      );

      // Click "Wezwij pogotowie (112)"
      await page.click('.emergency-action-card[data-type="ambulance"]');
      await page.waitForSelector('.emergency-confirm-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const confirmTitle = await page.textContent('.emergency-confirm-page h2');
      await assert(
        confirmTitle.includes('WEZWANO POMOC') || confirmTitle.includes('HELP IS COMING'),
        `Emergency confirm title: "${confirmTitle}"`,
        '10'
      );

      const confirmMsg = await page.isVisible('.ec-info');
      await assert(confirmMsg, 'Confirmation message visible', '10');

      await takeScreenshot(page, '10-emergency.png');
    });

    // --- Step 11: Back from Emergency ---
    await runStep(page, '11', 'Back from Emergency', async () => {
      // Click "ROZUMIEM"
      await page.click(
        '[data-action="navigate"][data-screen="senior-home"]'
      );
      await page.waitForSelector('.senior-home-page.active', { timeout: TIMEOUT });
      await sleep(400);

      await assert(true, 'Returned to senior home after emergency', '11');
      await takeScreenshot(page, '11-back-home.png');
    });

    // ═════════════════════════════════════════════════════════════════════
    // SUITE 2: VOLUNTEER FLOW (English)
    // ═════════════════════════════════════════════════════════════════════
    console.log('\n' + '='.repeat(60));
    console.log('🦸 SUITE 2: VOLUNTEER FLOW (English)');
    console.log('='.repeat(60));

    // --- Step 12: Fresh Start with English → Volunteer Role → Map ---
    await runStep(page, '12', 'Fresh Start with English', async () => {
      // Clear state and start fresh
      await page.evaluate(() => {
        localStorage.removeItem('pomoc-lang');
        localStorage.removeItem('pomoc-role');
      });
      await page.reload();
      await page.waitForSelector('.splash-page.active', { timeout: TIMEOUT });
      await sleep(300);

      // Click "Rozpocznij" (text is PL on splash regardless)
      await page.click('[data-action="navigate"][data-screen="language"]');
      await page.waitForSelector('.lang-page.active', { timeout: TIMEOUT });
      await sleep(300);

      // Click English
      await page.click('.lang-card[data-lang="en"]');
      await sleep(300);
      await page.waitForSelector('.lang-page.active', { timeout: TIMEOUT });

      // Check English is selected
      const enSelected = await page.$eval(
        '.lang-card[data-lang="en"]',
        (el) => el.classList.contains('selected')
      );
      await assert(enSelected, 'English card is selected', '12');

      // Continue button should now say "Continue"
      const continueText = await page.textContent('.lang-continue .md-btn');
      await assert(
        continueText.includes('Continue'),
        `Continue button shows "${continueText}"`,
        '12'
      );

      await takeScreenshot(page, '12a-language-en.png');
    });

    await runStep(page, '12b', 'Volunteer Role → Map', async () => {
      // Click Continue
      await page.click('.lang-continue .md-btn');
      await page.waitForSelector('.role-page.active', { timeout: TIMEOUT });
      await sleep(300);

      // Check role page is in English
      const roleTitle = await page.textContent('.role-header h1');
      await assert(
        roleTitle.includes('Who are you') || roleTitle.includes('Kim'),
        `Role page title: "${roleTitle}"`,
        '12b'
      );

      // Click Volunteer
      await page.click('.role-card[data-role="volunteer"]');
      await page.waitForSelector('.map-page.active', { timeout: TIMEOUT });
      await sleep(500);

      await assert(true, 'Map page visible after selecting volunteer role', '12b');
      await takeScreenshot(page, '12-volunteer-map.png');
    });

    // --- Step 13: Volunteer Home (Map) ---
    await runStep(page, '13', 'Volunteer Home (Map)', async () => {
      // Map area
      const mapArea = await page.isVisible('.map-area');
      await assert(mapArea, 'Map area visible', '13');

      // Map pins
      const mapPins = await page.$$('.map-pin');
      await assert(
        mapPins.length >= 2,
        `Map pins visible (found ${mapPins.length})`,
        '13'
      );

      // Bottom sheet
      const bottomSheet = await page.isVisible('.map-bottom-sheet');
      await assert(bottomSheet, 'Bottom sheet visible', '13');

      // Task cards in sheet
      const taskCards = await page.$$('.sheet-task-card');
      await assert(
        taskCards.length === 3,
        `3 task cards in sheet (found ${taskCards.length})`,
        '13'
      );

      // Bottom navigation (map page has full 5-item nav)
      const bottomNav = await page.isVisible('.bottom-nav');
      await assert(bottomNav, 'Bottom navigation visible', '13');

      await takeScreenshot(page, '13-map-detail.png');
    });

    // --- Step 14: View Task Detail ---
    await runStep(page, '14', 'View Task Detail', async () => {
      // Click on the first task card's header area (avoids button click)
      await page.click('.sheet-task-card:first-child .stc-header');
      await page.waitForSelector('.detail-page.active', { timeout: TIMEOUT });
      await sleep(400);

      // Task details
      const detailEmoji = await page.isVisible('.detail-big-emoji');
      await assert(detailEmoji, 'Task emoji visible on detail page', '14');

      const infoRows = await page.$$('.detail-info-row');
      await assert(
        infoRows.length === 3,
        `3 info rows visible (time, distance, location) (found ${infoRows.length})`,
        '14'
      );

      // Senior info card
      const seniorCard = await page.isVisible('.detail-senior-card');
      await assert(seniorCard, 'Senior info card visible', '14');

      // Description
      const description = await page.isVisible('.detail-description');
      await assert(description, 'Task description visible', '14');

      // Two bottom buttons
      const declineBtn = await page.isVisible('[data-action="go-back"]');
      const acceptBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="task-accepted"]'
      );
      await assert(declineBtn, '"Not now" (decline) button visible', '14');
      await assert(acceptBtn, '"I\'ll help!" (accept) button visible', '14');

      await takeScreenshot(page, '14-task-detail.png');
    });

    // --- Step 15: Accept Task ---
    await runStep(page, '15', 'Accept Task', async () => {
      // Click "I'll help!" button
      await page.click('[data-action="navigate"][data-screen="task-accepted"]');
      await page.waitForSelector('.accepted-page.active', { timeout: TIMEOUT });
      await sleep(500);

      const headerText = await page.textContent('.accepted-header');
      await assert(
        headerText.includes('Task accepted') || headerText.includes('Zadanie przyjęte'),
        `Accepted header text: "${headerText.substring(0, 40)}"`,
        '15'
      );

      // Summary
      const summary = await page.isVisible('.accepted-summary');
      await assert(summary, 'Task summary visible', '15');

      // Directions mini-map
      const directionsMap = await page.isVisible('.directions-map');
      await assert(directionsMap, 'Directions mini-map visible', '15');

      // Navigation buttons
      const startNavBtn = await page.isVisible('[data-action="start-nav"]');
      const arrivedBtn = await page.isVisible('[data-action="mark-arrived"]');
      await assert(startNavBtn, '"Start navigation" button visible', '15');
      await assert(arrivedBtn, '"I\'ve arrived!" button visible', '15');

      await takeScreenshot(page, '15-task-accepted.png');
    });

    // --- Step 16: Mark Arrived ---
    await runStep(page, '16', 'Mark Arrived', async () => {
      // Click "I've arrived!"
      await page.click('[data-action="mark-arrived"]');
      await sleep(400);

      // Wait for re-render (same page, new state)
      await page.waitForSelector('.accepted-page.active', { timeout: TIMEOUT });

      // "Start task" button should now appear
      const startTaskBtn = await page.isVisible('[data-action="start-task"]');
      await assert(startTaskBtn, '"Start task" button appears after arriving', '16');

      await takeScreenshot(page, '16-arrived.png');
    });

    // --- Step 17: Start Task → Complete → Volunteer Summary ---
    await runStep(page, '17', 'Start Task → Complete', async () => {
      // Click "Start task"
      await page.click('[data-action="start-task"]');
      await sleep(400);

      // Wait for re-render
      await page.waitForSelector('.accepted-page.active', { timeout: TIMEOUT });

      // Now the button should be "Task completed!" navigating to summary
      const completeBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="volunteer-summary"]'
      );
      await assert(completeBtn, '"Task completed!" button visible after starting task', '17');

      // Click to navigate to summary
      await page.click(
        '[data-action="navigate"][data-screen="volunteer-summary"]'
      );
      await page.waitForSelector('.vol-summary-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const summaryTitle = await page.textContent('.vol-summary-page');
      await assert(
        summaryTitle.includes('Task completed') || summaryTitle.includes('Zadanie wykonane'),
        `Volunteer summary title visible: "${summaryTitle.substring(0, 40)}"`,
        '17'
      );

      // Stats
      const stats = await page.$$('.vs-stat');
      await assert(
        stats.length >= 2,
        `Stats visible (found ${stats.length})`,
        '17'
      );

      // Action buttons
      const impactBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="impact-dashboard"]'
      );
      const backMapBtn = await page.isVisible(
        '[data-action="navigate"][data-screen="volunteer-home"]'
      );
      await assert(impactBtn, '"See your impact" button visible', '17');
      await assert(backMapBtn, '"Back to map" button visible', '17');

      await takeScreenshot(page, '17-volunteer-summary.png');
    });

    // --- Step 18: View Impact Dashboard ---
    await runStep(page, '18', 'Impact Dashboard', async () => {
      // Click "See your impact"
      await page.click(
        '[data-action="navigate"][data-screen="impact-dashboard"]'
      );
      await page.waitForSelector('.impact-page.active', { timeout: TIMEOUT });
      await sleep(500);

      // Hero section with "7" number
      const heroNumber = await page.textContent('.impact-number');
      await assert(heroNumber.trim() === '7', `Hero number is 7 (found "${heroNumber.trim()}")`, '18');

      // 2x2 stats grid
      const impactCards = await page.$$('.impact-card');
      await assert(
        impactCards.length === 4,
        `4 impact cards in grid (found ${impactCards.length})`,
        '18'
      );

      // Stats values: 14h, 23, 4.9, 5
      const cardNumbers = await page.$$eval('.ic-number', (els) =>
        els.map((e) => e.textContent.trim())
      );
      await assert(
        cardNumbers.includes('14h') && cardNumbers.includes('23'),
        `Stats grid contains 14h and 23: [${cardNumbers.join(', ')}]`,
        '18'
      );

      // Recent tasks list
      const taskItems = await page.$$('.impact-task-item');
      await assert(
        taskItems.length >= 2,
        `Recent task items visible (found ${taskItems.length})`,
        '18'
      );

      // Bottom nav "Impact" is active
      const activeNav = await page.$('.bottom-nav-item.active');
      const activeNavLabel = await activeNav.textContent();
      await assert(
        activeNavLabel.includes('Impact') || activeNavLabel.includes('Wpływ'),
        `Bottom nav "Impact" is active: "${activeNavLabel.trim()}"`,
        '18'
      );

      await takeScreenshot(page, '18-impact-dashboard.png');
    });

    // --- Step 19: Navigate to Tasks List ---
    await runStep(page, '19', 'Tasks List', async () => {
      // Click "Tasks" in bottom nav
      await page.click('[data-action="bottom-nav"][data-screen="mytasks"]');
      await page.waitForSelector('.mytasks-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const title = await page.textContent('.mytasks-page .title');
      await assert(
        title.includes('My Tasks') || title.includes('Moje zadania'),
        `Tasks page title: "${title}"`,
        '19'
      );

      // Two tabs
      const tabs = await page.$$('.mytasks-tab');
      await assert(tabs.length === 2, 'Two tabs (Active/History) visible', '19');

      await takeScreenshot(page, '19-tasks-list.png');
    });

    // --- Step 20: Switch to History Tab ---
    await runStep(page, '20', 'Tasks History Tab', async () => {
      // Click "History"
      await page.click('.mytasks-tab[data-tab="history"]');
      await sleep(400);

      // Wait for re-render
      await page.waitForSelector('.mytasks-page.active', { timeout: TIMEOUT });

      // History tab should be active
      const historyActive = await page.$eval(
        '.mytasks-tab[data-tab="history"]',
        (el) => el.classList.contains('active')
      );
      await assert(historyActive, 'History tab is active', '20');

      // History task cards visible
      const historyCards = await page.$$('.mytask-card');
      await assert(
        historyCards.length >= 1,
        `History task cards visible (found ${historyCards.length})`,
        '20'
      );

      await takeScreenshot(page, '20-tasks-history.png');
    });

    // ═════════════════════════════════════════════════════════════════════
    // SUITE 3: LANGUAGE SWITCHING
    // ═════════════════════════════════════════════════════════════════════
    console.log('\n' + '='.repeat(60));
    console.log('🌐 SUITE 3: LANGUAGE SWITCHING');
    console.log('='.repeat(60));

    // --- Step 21: Navigate back to Map ---
    await runStep(page, '21', 'Navigate Back to Map', async () => {
      // Click "Map" in bottom nav
      await page.click('[data-action="bottom-nav"][data-screen="volunteer-home"]');
      await page.waitForSelector('.map-page.active', { timeout: TIMEOUT });
      await sleep(400);

      await assert(true, 'Navigated back to map page', '21');

      await takeScreenshot(page, '21-back-to-map.png');
    });

    // --- Step 22: Toggle Language ---
    await runStep(page, '22', 'Toggle Language to Polish', async () => {
      // Click 🌐 icon to toggle language
      await page.click('[data-action="toggle-language"]');
      await sleep(400);

      // Wait for re-render
      await page.waitForSelector('.map-page.active', { timeout: TIMEOUT });

      // Check that text changed to Polish
      const sheetTitle = await page.textContent('.sheet-title');
      await assert(
        sheetTitle.includes('Zadania w pobliżu'),
        `Sheet title changed to Polish: "${sheetTitle}"`,
        '22'
      );

      // Check accept button text changed to "Pomogę!"
      const acceptBtn = await page.$('.stc-actions .md-btn-filled');
      if (acceptBtn) {
        const btnText = await acceptBtn.textContent();
        await assert(
          btnText.includes('Pomogę'),
          `Accept button text in Polish: "${btnText}"`,
          '22'
        );
      }

      await takeScreenshot(page, '22-lang-toggle.png');
    });

    // ═════════════════════════════════════════════════════════════════════
    // SUITE 4: SENIOR PROFILE
    // ═════════════════════════════════════════════════════════════════════
    console.log('\n' + '='.repeat(60));
    console.log('👤 SUITE 4: SENIOR PROFILE');
    console.log('='.repeat(60));

    // --- Step 23: Navigate to Task Detail from Map ---
    await runStep(page, '23', 'Navigate to Task Detail', async () => {
      // We're on the map page. Click first task card header
      await page.click('.sheet-task-card:first-child .stc-header');
      await page.waitForSelector('.detail-page.active', { timeout: TIMEOUT });
      await sleep(400);

      const seniorCard = await page.isVisible('.detail-senior-card');
      await assert(seniorCard, 'Senior info card visible on detail page', '23');

      await takeScreenshot(page, '23-task-detail-senior.png');
    });

    // --- Step 24: Click Senior Profile from Task Detail ---
    await runStep(page, '24', 'Click Senior Profile from Task Detail', async () => {
      // Click the senior info card (has data-action="seniorProfile")
      await page.click('[data-action="seniorProfile"]');
      await page.waitForSelector('.profile-page.active', { timeout: TIMEOUT });
      await sleep(500);

      // Verify profile title
      const profileTitle = await page.textContent('.profile-page .title');
      await assert(
        profileTitle.includes('Profil') || profileTitle.includes('Profile'),
        `Profile page title: "${profileTitle}"`,
        '24'
      );

      // Verify Zofia Kowalska name is visible
      const profileName = await page.isVisible('.profile-name');
      const nameText = await page.textContent('.profile-name');
      await assert(profileName, 'Profile name element visible', '24');
      await assert(
        nameText.includes('Zofia Kowalska'),
        `Profile name is "Zofia Kowalska" (found: "${nameText}")`,
        '24'
      );

      // Verify stats grid is visible
      const statsGrid = await page.isVisible('.profile-stats-grid');
      await assert(statsGrid, 'Profile stats grid visible', '24');

      // Verify badges section is visible
      const badges = await page.$$('.profile-badge');
      await assert(
        badges.length === 2,
        `2 profile badges visible (found ${badges.length})`,
        '24'
      );

      // Verify avatar is visible
      const avatar = await page.isVisible('.profile-avatar');
      await assert(avatar, 'Profile avatar visible', '24');

      // Verify detail rows
      const detailRows = await page.$$('.profile-detail-row');
      await assert(
        detailRows.length === 2,
        `2 detail rows visible (found ${detailRows.length})`,
        '24'
      );

      // Verify rating
      const rating = await page.isVisible('.profile-rating');
      await assert(rating, 'Profile rating section visible', '24');

      await takeScreenshot(page, '24-senior-profile.png');
    });

    // --- Step 25: Back from Profile ---
    await runStep(page, '25', 'Back from Profile', async () => {
      // Click back button
      await page.click('.back-btn');
      await page.waitForSelector('.detail-page.active', { timeout: TIMEOUT });
      await sleep(400);

      await assert(true, 'Returned to task detail after profile back', '25');
    });

    // --- Step 26: Navigate to Senior Home and test profile link ---
    await runStep(page, '26', 'Senior Home Profile Link', async () => {
      // Navigate to senior home by changing role via JS and navigating
      await page.evaluate(() => {
        App.state.role = 'senior';
        App.navigate('senior-home', 'forward');
      });
      await page.waitForSelector('.senior-home-page.active', { timeout: TIMEOUT });
      await sleep(500);

      // Check the senior avatar button is visible
      const avatarBtn = await page.isVisible('.senior-avatar-btn');
      await assert(avatarBtn, 'Senior avatar button visible on home page', '26');

      // Click the avatar button
      await page.click('.senior-avatar-btn');
      await page.waitForSelector('.profile-page.active', { timeout: TIMEOUT });
      await sleep(400);

      // Verify profile loaded
      const nameText = await page.textContent('.profile-name');
      await assert(
        nameText.includes('Zofia Kowalska'),
        `Profile name "Zofia Kowalska" visible from senior home (found: "${nameText}")`,
        '26'
      );

      await takeScreenshot(page, '26-senior-profile-from-home.png');
    });

    // --- Step 27: Back from Profile to Senior Home ---
    await runStep(page, '27', 'Back to Senior Home', async () => {
      // Click back button
      await page.click('.back-btn');
      await page.waitForSelector('.senior-home-page.active', { timeout: TIMEOUT });
      await sleep(400);

      await assert(true, 'Returned to senior home after profile back', '27');
      await takeScreenshot(page, '27-back-to-senior-home.png');
    });

    // ─── Summary ──────────────────────────────────────────────────────
    totalTests = passed + failed;
    console.log('\n' + '='.repeat(60));
    console.log(`📊 RESULTS: ${passed} passed, ${failed} failed out of ${totalTests} tests`);
    console.log('='.repeat(60));

    if (failures.length > 0) {
      console.log('\nFailures:');
      failures.forEach((f) => {
        console.log(`  ❌ ${f.step}: ${f.message}`);
      });
    }

  } catch (err) {
    console.error(`\n🔥 Fatal error: ${err.message}`);
    console.error(err.stack);
    failed++;
  } finally {
    // Cleanup
    await browser.close();
    await serverModule.stop(server);
  }

  // Save test report
  const report = {
    date: new Date().toISOString(),
    passed,
    failed,
    total: totalTests || passed + failed,
    screenshots,
    failures,
    success: failed === 0,
  };

  const reportPath = path.join(__dirname, 'test-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`\n📝 Report saved to e2e/test-report.json`);

  process.exit(failed > 0 ? 1 : 0);
}

main();
