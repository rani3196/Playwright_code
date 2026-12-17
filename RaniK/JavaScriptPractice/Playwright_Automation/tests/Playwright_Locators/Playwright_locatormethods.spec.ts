/**
 * Locator method	     Purpose	                Example
getByRole()	           Locate by role	            page.getByRole('button')
getByText()	           Locate by visible text	    page.getByText('Login')
getByLabel()	       Locate by label	            page.getByLabel('Username')
getByPlaceholder()	   Locate by placeholder	    page.getByPlaceholder('Enter email')
getByAltText()	       Locate images by alt text	page.getByAltText('Logo')
getByTitle()	       Locate by title attribute	page.getByTitle('Home')
getByTestId()	       Locate by test ID	        page.getByTestId('login-btn')
locator()              Locate by CSS selector	    page.locator('button.submit')
 * 
 */

import {expect, test} from  'playwright/test'
test.describe ( "Playwright Locators methods " ,  ()=>
{

    test("getByRole Method" ,  async ({page}) => {

        await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
        const Pri_button = page.getByRole("button" , {name:"Primary Action"})
        //assertion and verify button status
        await expect (Pri_button).toBeVisible()
        




})

})
