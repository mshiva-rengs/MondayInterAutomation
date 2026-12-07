const { test, expect } = require("@playwright/test");
const {
  RegistrationPage,
} = require("../../pages/Registration/registrationPage");

test("Register User", async ({ page }) => {
  await page.goto("http://automationexercise.com");

  const registration = new RegistrationPage(page);
  await registration.registerUser(
    "John Doe",
    // Unique email on every run; a reused email fails with "Email Address already exist!".
    `user${Date.now()}${Math.floor(Math.random() * 1000)}@test.com`,
    "password123",
    "10",
    "5",
    "1990",
    "John",
    "Doe",
    "123 Main St",
    "Apt 4B",
    "United States",
    "California",
    "Los Angeles",
    "90001",
    "555-1234",
  );

  // Check: the account was created.
  await expect(page).toHaveURL(/\/account_created$/);
  await expect(page.locator("h2[data-qa='account-created']")).toHaveText(/account created!/i);
});
