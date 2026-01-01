import { test, expect } from '../fixtures/myFixture';
import { LoginFixture } from '../fixtures/myFixture';

// test('Go the the website', async({page})=>{

//  await page.goto('https://www.saucedemo.com/');
//  await expect(page.getByText('Swag Labs')).toBeVisible();
//  await page.getByRole('textbox',{name:'username'}).fill('standard_user');
// await page.getByRole('textbox',{name:'password'}).fill('secret_sauce');
// await page.getByRole('button', {name:'login'}).click();
// });

test('Using Login Fixture', async({LoginFixture})=>{
 await LoginFixture.getByRole('heading',{name:'Products'}).toBeVisible()
});


