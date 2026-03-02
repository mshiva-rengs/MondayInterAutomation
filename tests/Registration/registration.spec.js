const { test, expect } = require("@playwright/test");
const {
  RegistrationPage,
} = require("../../pages/Registration/registrationPage");

test("Register User", async ({ page }) => {
  await page.goto("http://automationexercise.com");

  const registration = new RegistrationPage(page);
  await registration.registerUser(
    "John Doe",
    " mahzztss@miho.co.za",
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

  
});
