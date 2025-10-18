export default class ValidateUser{
/**
   * @param {import('@playwright/test').Page} page
   */

  //Locators 
  constructor(page){
    this.page=page;
    this.adminOption=page.locator('//span[text()="Admin"]');
    this.userName=page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input');
    this.searchBtn=page.locator('//button[@type="submit"]');
    this.searchValue=page.locator('//div[text()="maria"]');
  }
    

  async searchUser(username){
    await this.adminOption.click();
    await this.userName.fill(username);
    await this.searchBtn.click();
    
  }

}