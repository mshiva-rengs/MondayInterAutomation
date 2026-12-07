class ContactUsPage {
    constructor(page) {

        this.page = page;
        // "Contact us" link in the top navigation bar.
        this.ContactUsBtn = page.locator("a[href='/contact_us']");
        // Form heading, used to confirm the Contact Us page loaded.
        this.ContactUsHeading = page.getByRole('heading', { name: 'Get In Touch' });
        this.ContactUsNamefiled = page.locator("input[placeholder='Name']");
        this.ContactUsEmailfield = page.locator("input[placeholder='Email']");
        this.ContactUsSubjectfield = page.locator("input[placeholder='Subject']");
        // Placeholder is "Your Message Here", so match on data-qa instead.
        this.ContactUsMessagefield = page.locator("textarea[data-qa='message']");
        this.ContactUsSubmitBtn = page.locator("input[data-qa='submit-button']");
        // Success banner shown after submitting. The page can render it twice,
        // so take the first match to avoid a strict-mode error.
        this.SuccessMsg = page.locator(".status.alert-success", { hasText: "Success! Your details have been submitted successfully." }).first();

    }

    async navigateToContactUs() {
        await this.ContactUsBtn.click();
        // Wait for the full page load: the form's submit handler is attached by a script at the end of the page.
        await this.page.waitForURL("**/contact_us", { waitUntil: "load" });
    }

    async contactUsForm(CUname, CUemail, CUsubject, CUmessage) {

        await this.ContactUsNamefiled.fill(CUname);
        await this.ContactUsEmailfield.fill(CUemail);
        await this.ContactUsSubjectfield.fill(CUsubject);
        await this.ContactUsMessagefield.fill(CUmessage);

        // Submit opens a "Press OK to proceed!" confirm dialog; accept it so the form is actually sent.
        this.page.once('dialog', dialog => dialog.accept());
        await this.ContactUsSubmitBtn.click();
    }
 }
module.exports = { ContactUsPage };
