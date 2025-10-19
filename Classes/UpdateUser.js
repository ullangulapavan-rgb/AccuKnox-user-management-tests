export default class UpdateUser{
  /**
   * @param {import('@playwright/test').Page} page
   */


  

  //Locators 
  constructor(page){
    this.page=page;
    this.adminOption=page.locator('//span[text()="Admin"]');
    this.addButton=page.locator('button:has-text("Add")');
    this.userName=page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input');
    this.searchBtn=page.locator('//button[@type="submit"]');
    this.searchValue=page.locator('//div[text()="OrangeTest"]');
    this.editButton=page.locator('//i[@class="oxd-icon bi-pencil-fill"]');
    this.checkBox=page.locator('//*[@class="oxd-icon bi-check oxd-checkbox-input-icon"]')
    this.userNameInput=page.locator("//div[@class='oxd-form-row']//div[@class='oxd-grid-2 orangehrm-full-width-grid']//div[@class='oxd-grid-item oxd-grid-item--gutters']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']");
    this.passwordInput=page.locator("//div[@class='oxd-grid-item oxd-grid-item--gutters user-password-cell']//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@type='password']");
    this.confirmPwd=page.locator("div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']");
    this.loginButton = page.locator('button[type="submit"]');
    

  }
    

  async updateUser( initialUserName, userName, password, confirmPwd ){

    await this.adminOption.click();
    //await this.addButton.click();
    await this.page.waitForTimeout(3000);
     const initUserName =await this.userName.fill(initialUserName);
     await this.page.waitForTimeout(5000);
    await this.searchBtn.click();
    await this.page.waitForTimeout(5000);
    await this.editButton.click();
    await this.page.waitForTimeout(5000);
    await this.userNameInput.fill(userName);
    await this.checkBox.click(); 
    await this.passwordInput.fill(password);
    await this.confirmPwd.fill(confirmPwd);
    await this.page.waitForTimeout(2000);
    await this.loginButton.click();
  

    return ['${userName}', '${password}', '${confirmPwd}'];
  }
  

}