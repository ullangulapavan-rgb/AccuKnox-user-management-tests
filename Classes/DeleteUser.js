export default class DeleteUser{
/**
   * @param {import('@playwright/test').Page} page
   */

  //Locators 
  constructor(page){
    this.page=page;
    this.adminOption=page.locator('//span[text()="Admin"]');
    this.userName=page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input');
    this.searchBtn=page.locator('//button[@type="submit"]');
    this.searchValue=page.locator('//div[text()="OrangeTest"]');
    //this.checkSearchedValue= page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[2]/div[3]/div/div[2]/div/div/div[1]/div/div/label/span/i');
    this.checkSearchedValue=page.locator('//*[@class="oxd-icon bi-trash"]');
     //this.checkSearchedValue=page.locator('//div[@data-row-id="123"]//i[@class="oxd-icon bi-trash"]');
    this.deleteButton=page.locator('//*[text()=" Delete Selected "]');
    this.deleteConfirmation=page.locator('//*[text()=" Yes, Delete "]');

  }
    

  async deleteUser(username){
    await this.adminOption.click();
    await this.userName.fill(username);
    await this.searchBtn.click();
    //await this.page.pause();
    await this.page.waitForTimeout(10000);
    await this.checkSearchedValue.click();
    //await this.deleteButton.click();
    await this.deleteConfirmation.click();
    await this.page.waitForTimeout(3000);
    
  }

}