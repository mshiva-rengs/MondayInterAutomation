const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/Login/LoginPage");

test("Valid Login", async ({ page }) => {
  await page.goto("http://automationexercise.com");

  const login = new LoginPage(page);
  await login.loginUser("mc.mogashwa@gmail.com", "Tshepo@2010");

  await expect(page.locator("a[href='/logout']")).toBeVisible();
  await page.screenshot({ path: "pages//Login//LogInScreens//LogIn-test.png" });
});
