import {test} from '@playwright/test'

test("Select all checkboxes using advance xpath" ,async ({page}) => 

{
    await page.goto("https://themes.coderthemes.com/simple/html/tables-datatables-checkbox-select.html")
    await page.locator("//td[text() = '3M Company']/preceding-sibling::td/input").check()
    const companies_Array = ['Abbott Laboratories' , 'AbbVie' , 'AbbVie Inc.' , 'Amazon.com Inc.', 'American Express' , 'Apple Inc.' , 'AT&T Inc.' , 'Biogen Inc.']
    for(var company of companies_Array)
    {

          await page.locator(`//td[text() = '${company}']/preceding-sibling::td/input`).check()
         

    }



})

test("Select all colleges name  in list" , async({page})=>
{

    await page.goto(" https://www.nirfindia.org/Rankings/2025/OverallRanking.html")
   const allrows = await page.locator("//table[@id='tbl_overall']/tbody/tr").all()



    for(var i = 1; i<=allrows.length; i++)
    {
        const clgdetails = await page.locator(`//table[@id='tbl_overall']/tbody/tr[${i}]/td[2]`).textContent()
         console.log("--------------------------")

        
        console.log(i , clgdetails)

        console.log("--------------------------")


    }


    




}
)


