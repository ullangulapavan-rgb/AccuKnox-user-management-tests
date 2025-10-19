export default class NewUser{
  /**
   * @param {import('@playwright/test').Page} page
   */

  //Locators 
  constructor(page){
    this.page=page;
    this.adminOption=page.locator('//span[text()="Admin"]');
    this.addButton=page.locator('button:has-text("Add")');
    this.userRoleDropdown=page.locator("(//div)[29]");
    this.userRoleValue=page.locator("//div[@role='option' and contains(., 'ESS')]");
    this.empNameInput=page.locator('//input[@placeholder="Type for hints..."]');
    //this.employeeSelection=page.locator("//div[@role='option' and contains(., 'Orange Test')]")
    this.employeeSelection=page.locator("//div[contains(@class, 'oxd-autocomplete-text-input oxd-autocomplete-text-input--active') and contains(text(), 'Orange Test ')]");
    this.status=page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[1]/div/div[3]/div/div[2]/div/div');
    this.statusValue=page.locator("//div[@role='option' and span[text()='Enabled']]");
    //this.userNameInput=page.locator('//div[@class="oxd-input-group oxd-input-field-bottom-space"]//div/input');
    this.userNameInput=page.locator("//div[@class='oxd-form-row']//div[@class='oxd-grid-2 orangehrm-full-width-grid']//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
    //this.passwordInput=page.locator('//input[@type="password"]');
    this.passwordInput=page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters user-password-cell']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");
    //this.confirmPwd=page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/form/div[2]/div/div[2]/div/div[2]/input');
    this.confirmPwd=page.locator("div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']");
    this.loginButton = page.locator('button[type="submit"]');
    

  }
    

  async newUserCreation(userName, password, confirmPwd ){

    await this.adminOption.click();
    await this.addButton.click();
    await this.userRoleDropdown.click();
    //await this.page.waitForTimeout(2000);
    await this.userRoleValue.click();
    const empInput = await this.page.locator('//input[@placeholder="Type for hints..."]');
await empInput.fill('orange test');


// Wait for any dropdown option to appear
await this.page.waitForSelector("//div[@role='option']", { state: 'visible', timeout: 5000 });
await this.page.waitForTimeout(7000);
// Use keyboard to select the first suggestion
await empInput.press('ArrowDown');
await empInput.press('Enter');



    //await this.employeeSelection.click();
    await this.status.click();
    await this.statusValue.click();
    await this.userNameInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.confirmPwd.fill(confirmPwd);
    await this.loginButton.click();
    //await this.page.waitForTimeout(3000);
  }
  

}