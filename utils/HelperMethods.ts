import test, {
  chromium,
  expect,
  type Locator,
  type Page,
} from "@playwright/test";
export { navigate_to, click_on, fill_in as enter_into };

async function navigate_to(page: Page, url: string) {
    await page.goto(url).then(() => 
        console.log(`Navigated to "${url}"`)
    );
}

async function click_on(locator: Locator, message?: string) {
    await locator.click().then(() => 
        console.log(`Clicked on the ${message ? `"${message}"` : "element"}`)
    );
}

async function fill_in(locator: Locator, str: string, message?: string) {
    await locator.fill(str).then(() =>
        console.log(`Entered text "${str}" into ${message ? `"${message}"` : "the element"}`)
    );
}
