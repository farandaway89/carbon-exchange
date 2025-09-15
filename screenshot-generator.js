const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generateScreenshots() {
  const browser = await puppeteer.launch({
    headless: false, // Show browser for debugging
    defaultViewport: { width: 1920, height: 1080 }
  });
  
  const page = await browser.newPage();
  
  // Create screenshots directory
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir);
  }
  
  try {
    // Wait for local server to be ready
    console.log('Waiting for server...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle2' });
    
    // 1. Main page screenshot
    console.log('Taking main page screenshot...');
    await page.screenshot({
      path: path.join(screenshotDir, '1-main-page.png'),
      fullPage: true
    });
    
    // 2. Click simulation button and take screenshot
    console.log('Clicking simulation button...');
    const simulationButton = await page.waitForSelector('button:contains("시뮬레이션")', { timeout: 5000 });
    await simulationButton.click();
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: path.join(screenshotDir, '2-wallet-connected.png'),
      fullPage: true
    });
    
    // 3. Navigate to trading page
    console.log('Navigating to trading page...');
    await page.goto('http://localhost:3001/trading', { waitUntil: 'networkidle2' });
    await page.screenshot({
      path: path.join(screenshotDir, '3-trading-page.png'),
      fullPage: true
    });
    
    // 4. Click simulation button on trading page
    console.log('Connecting wallet on trading page...');
    try {
      const tradingSimButton = await page.waitForSelector('button:contains("시뮬레이션")', { timeout: 3000 });
      await tradingSimButton.click();
      await page.waitForTimeout(2000);
    } catch (e) {
      console.log('Simulation button already active or not found');
    }
    
    // 5. Select a carbon credit
    console.log('Selecting carbon credit...');
    const selectButtons = await page.$$('button');
    for (let button of selectButtons) {
      const text = await button.textContent();
      if (text && text.includes('선택')) {
        await button.click();
        break;
      }
    }
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotDir, '4-credit-selected.png'),
      fullPage: true
    });
    
    // 6. Fill amount and take screenshot
    console.log('Filling trade amount...');
    await page.fill('input[type="number"]', '10');
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotDir, '5-trade-ready.png'),
      fullPage: true
    });
    
    // 7. Execute trade
    console.log('Executing trade...');
    const tradeButtons = await page.$$('button');
    for (let button of tradeButtons) {
      const text = await button.textContent();
      if (text && text.includes('매수 주문')) {
        await button.click();
        break;
      }
    }
    await page.waitForTimeout(3000); // Wait for trade processing
    await page.screenshot({
      path: path.join(screenshotDir, '6-trade-completed.png'),
      fullPage: true
    });
    
    // 8. Navigate to ESG page
    console.log('Navigating to ESG page...');
    await page.goto('http://localhost:3001/esg', { waitUntil: 'networkidle2' });
    await page.screenshot({
      path: path.join(screenshotDir, '7-esg-overview.png'),
      fullPage: true
    });
    
    // 9. Click ESG category
    console.log('Selecting ESG category...');
    const esgCards = await page.$$('.bg-white.rounded-lg.shadow.p-6.cursor-pointer');
    if (esgCards.length > 0) {
      await esgCards[0].click();
      await page.waitForTimeout(1000);
    }
    await page.screenshot({
      path: path.join(screenshotDir, '8-esg-details.png'),
      fullPage: true
    });
    
    console.log('Screenshots generated successfully!');
    
  } catch (error) {
    console.error('Error generating screenshots:', error);
  } finally {
    await browser.close();
  }
}

generateScreenshots();