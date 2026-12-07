const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/Login/LoginPage");
const { ContactUsPage } = require("../../pages/ContactUs/ContactUsPage");


test("Contact Us Form", async ({ page }) => {
  await page.goto("http://automationexercise.com");


  const login = new LoginPage(page);
  await login.loginUser("mc.mogashwa@gmail.com", "Tshepo@2010");
  // Check: login worked (header shows "Logged in as <name>").
  await expect(page.getByText("Logged in as")).toBeVisible();

  const contactUs = new ContactUsPage(page);
  await expect(page).toHaveURL(/.*automationexercise/);
  await contactUs.navigateToContactUs();
  // Check: we landed on the Contact Us page.
  await expect(page).toHaveURL(/\/contact_us$/);
  await expect(contactUs.ContactUsHeading).toBeVisible();

  await contactUs.contactUsForm("Mogashwa", "mc.mogashwa@gmail.com", "The Grey",
" Once more into the fray Into the last good fight Ill ever know.Live and die on this dayLive and die on this day" );

  // Check: the form was actually submitted. The message appears after the page
  // posts and reloads, which can be slow, so allow up to 15s.
  await expect(contactUs.SuccessMsg).toBeVisible({ timeout: 15000 });
});
