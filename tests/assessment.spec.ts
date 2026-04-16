import test, { expect, type Locator, type Page } from "@playwright/test";
import { navigate_to, click_on, enter_into } from "../utils/HelperMethods";

test("Login Automation", async ({ page }) => {
    await navigate_to(page, "https://practicetestautomation.com/practice-test-login/");
    await enter_into(page.getByRole("textbox", { name: "Username" }), "student", "Username");
    await enter_into(page.getByRole("textbox", { name: "Password" }), "Password123", "Password");
    await click_on(page.getByRole("button", { name: "Submit" }), "Submit");
    await expect(page.getByRole("heading", { name: "Logged In Successfully" })).toBeVisible();
    await click_on(page.getByRole("link", { name: "Log out" }), "Log out");
});

test("Add Item to Cart, Verify Checkout", async ({ page }) => {
    await navigate_to(page, "https://www.saucedemo.com/");
    await enter_into(page.getByRole("textbox", { name: "Username" }), "standard_user", "Username");
    await enter_into(page.getByRole("textbox", { name: "Password" }), "secret_sauce", "Password");
    await click_on(page.getByRole("button", { name: "Login" }), "Login");

    const add_product_to_cart = page.getByRole("button", { name: "Add to cart" });
    await click_on(add_product_to_cart.first(), "Add to cart");
    await click_on(add_product_to_cart.first(), "Add to cart");

    const cart_badge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cart_badge).toHaveText("2");
    await click_on(page.getByRole("button", { name: "Remove" }).first(), "Remove");
    await expect(cart_badge).toHaveText("1");

    await click_on(page.locator('a[data-test="shopping-cart-link"]'), "Shopping Cart");
    await click_on(page.locator('button[data-test="checkout"]'), "Checkout");
    await enter_into(page.getByRole("textbox", { name: "First Name" }), "Standard", "First Name");
    await enter_into(page.getByRole("textbox", { name: "Last Name" }), "User", "Last Name");
    await enter_into(page.getByRole("textbox", { name: "Zip/Postal Code" }), "100001", "Zip/Postal Code");
    await click_on(page.locator('input[data-test="continue"]'), "Continue");
    await click_on(page.locator('button[data-test="finish"]'), "Finish");
    await expect(page.getByText("Thank you for your order")).toBeVisible();
});

test("Handle Dynamic Element", async ({ page }) => {
    await navigate_to(page, "https://the-internet.herokuapp.com/dynamic_loading/1");
    await click_on(page.getByRole("button", { name: "Start" }), "Start");
    await page.waitForSelector('text=Hello World!', { state: 'visible' });
    await expect(page.getByText("Hello World!")).toBeVisible();
});

test('Verify successful login', async ({ page }) => {
    await navigate_to(page, "https://practicetestautomation.com/practice-test-login/");
    await enter_into(page.getByRole("textbox", { name: "Username" }), "student", "Username");
    await enter_into(page.getByRole("textbox", { name: "Password" }), "Password123", "Password");
    await click_on(page.getByRole("button", { name: "Submit" }), "Submit");
    const successMessage = page.locator('h1').filter({ hasText: 'Logged In Successfully' });
    await expect(successMessage).toBeVisible();
});
