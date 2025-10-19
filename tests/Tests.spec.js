import { test, expect } from '@playwright/test';
import LoginPage from '../Classes/LoginPage.js';
import NewUser from '../Classes/NewUser.js';
import SearchUser from '../Classes/SearchUser.js';
import DeleteUser from '../Classes/DeleteUser.js';
import UpdateUser from '../Classes/UpdateUser.js';


//Login functionality
test('HomePageLogin', async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('Admin', 'admin123');
// Add assertions here

const pageTitle = await page.title();
console.log("Page Title: ",pageTitle);

await expect(page).toHaveTitle(pageTitle);
});

//Create a new user
test('CreateNewUser',async({page})=>{
const loginPage = new LoginPage(page);
const createUser = new NewUser(page);
await loginPage.goto();
await loginPage.login('Admin', 'admin123');
await createUser.newUserCreation('OrangeTest','tesT@123', 'tesT@123');
await page.waitForTimeout(5000);
});


//Update user
test('UpdateUser',async({page})=>{
const loginPage = new LoginPage(page);
const updateuser = new UpdateUser(page);
await loginPage.goto();
await loginPage.login('Admin', 'admin123');
const value=await updateuser.updateUser('OrangeTest','JohnTest','TesT@123', 'TesT@123');
console.log("Initial User Name: ",value);
await page.waitForTimeout(5000);

});









//Search User
test('SearchUser', async ({ page }) => {
const loginPage = new LoginPage(page);
const searchuser = new SearchUser(page);
await loginPage.goto();
await loginPage.login('Admin', 'admin123');
await searchuser.searchUser('maria');

 });

//Delete User
test('DeleteUser', async ({ page }) => {
const loginPage = new LoginPage(page);
const deleteuser = new DeleteUser(page);
await loginPage.goto();
await loginPage.login('Admin', 'admin123');
await deleteuser.deleteUser('OrangeTest');

 })

//



