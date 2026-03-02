class RegistrationPage {
  constructor(page) {
    this.page = page;

    this.signUpBtn = page.locator("a[href='/login']");
    this.SNameField = page.locator("input[placeholder='Name']");
    this.SMailField = page.locator("input[data-qa='signup-email']");
    this.SingUpBtn = page.locator("button[data-qa='signup-button']");
    this.TittleChck = page.locator("#id_gender1");

    // Validate name field
    this.regNameField = page.locator("#name");

    this.regPassField = page.locator("#password");

    //Date of Birth.
    this.DOBDayField = page.locator("#days");
    this.DOBMnthField = page.locator("#months");
    this.DOMYrField = page.locator("#years");

    // marketing radio buttons.
    this.newsletter = page.locator("#newsletter");
    this.optin = page.locator("#optin");

    // Validate fields.
    this.AdNameField = page.locator("#first_name");
    this.AdLNameField = page.locator("#last_name");
    this.Address1Field = page.locator("#address1");
    this.Address2Field = page.locator("#address2");
    this.AdCountryField = page.locator("#country");
    this.AdStateField = page.locator("#state");
    this.AdCityField = page.locator("#city");
    this.AdZipField = page.locator("#zipcode");
    this.AdMobileField = page.locator("#mobile_number");
    this.CreateBtn = page.locator("button[data-qa='create-account']");
  }

    async registerUser(name, email, password, day, month, year, fname, lname, address1, address2, country, state, city, zip, mobile) {


        await this.signUpBtn.click();   
        await this.SNameField.fill(name);
        await this.SMailField.fill(email);
        await this.SingUpBtn.click();
        await this.TittleChck.click();
        await this.regPassField.fill(password);
        await this.DOBDayField.selectOption(day);
        await this.DOBMnthField.selectOption(month); 
        await this.DOMYrField.selectOption(year);
        await this.newsletter.click();
        await this.optin.click();

        await this.AdNameField.fill(fname);
        await this.AdLNameField.fill(lname);
        await this.Address1Field.fill(address1);
        await this.Address2Field.fill(address2);
        await this.AdCountryField.selectOption(country);
        await this.AdStateField.fill(state);
        await this.AdCityField.fill(city);
        await this.AdZipField.fill(zip);
        await this.AdMobileField.fill(mobile);
        await this.CreateBtn.click();
        await this.page.waitForURL("https://automationexercise.com/account_created");
        await this.page.screenshot({ path: 'pages//Registration//RegShot//registration-success.png' });
        
    }
}
module.exports = { RegistrationPage };
