//Fixture is a feature by playwright that prepare something before test execution and also can do some cleanup after test execution.

import {test as base} from '@playwright/test'; 
import { expect } from '@playwright/test';

// 1: Here we have imported test as base from playwright.Means that there is a test object in @playwright/test we import it as base.

// 2: Base means that keep the original test object as it is and we will extend it with our own fixtures. Because already the test object contains many special fixtures that we don't want to ruin.

//3: Now we extend the base with our custom fixtures.And stores the base in test variable(it could be any name but we use test for better understanding).

//4: Means that i have a modified test object with my own fixtures and also with all the original fixtures of playwright test object.



// export const test = base.extend({
    
//     fixture1:  async({}, use)=>{
        
//         await use(); 
//         // 1:This is where the fixture passes the data to test i-e: we store some data in a variable or object, or any other type and pass it to test as a parameter of use().
        
//         //2: And also the script written before this line is executed before.
//     },

//     // 3: we can also have multiple fixtures in a single object.
//     fixture2: async({}, use)=>{

//         await use();
//     }
// })

export const test = base.extend(
    {

            LoginFixture: async({page}, use) =>{

                await page.goto('https://www.saucedemo.com/');

                await page.getByRole('textbox',{name:'username'}).fill('standard_user');
                await page.getByRole('textbox',{name:'password'}).fill('secret_sauce');
                await page.getByRole('button', {name:'Login'}).click();

                await use(page);
            }
    }

);

export {expect};

