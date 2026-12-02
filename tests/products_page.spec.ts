import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/login_functionality';

test.describe('Products page',() => {
    let loginPage: LoginPage;

    test.beforeEach(async ({page})=>{
        loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
    })

    test('Test_012', async ({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL!);
        await expect(page).toHaveTitle("Swag Labs");
        const productsTitle = page.locator('[data-test="title"]');
        await expect(productsTitle).toBeVisible();
        await expect(productsTitle).toHaveText('Products');

        const productItems = page.locator('.inventory_item');
        await expect(productItems).toHaveCount(6);

        const expectedProducts = [
            { name: 'Sauce Labs Backpack', price: '$29.99' },
            { name: 'Sauce Labs Bike Light', price: '$9.99' },
            { name: 'Sauce Labs Bolt T-Shirt', price: '$15.99' },
            { name: 'Sauce Labs Fleece Jacket', price: '$49.99' },
            { name: 'Sauce Labs Onesie', price: '$7.99' },
            { name: 'Test.allTheThings() T-Shirt (Red)', price: '$15.99' },
        ];

        const itemNames = page.locator('[data-test="inventory-item-name"]');
        const itemPrices = page.locator('[data-test="inventory-item-price"]');

        await expect(itemNames).toHaveText(expectedProducts.map(p => p.name));
        await expect(itemPrices).toHaveText(expectedProducts.map(p => p.price));
    });
    test('Test_013', async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const productItems = page.locator('.inventory_item');
        const count=await productItems.count();
        expect(count).toBe(6);

        for (let i=0;i<count;i++){
            const card = productItems.nth(i);
            const name = await card.locator('.inventory_item_name');
            await expect(name).toBeVisible();
            await expect(name).not.toBeEmpty();
            const price = await card.locator('.inventory_item_price');
            await expect(price).toBeVisible();
            await expect(price).not.toBeEmpty();
            const image = await card.locator('img.inventory_item_img');
            await expect(image).toBeVisible();
            const addToCartBtn = await card.locator('button');
            await expect(addToCartBtn).toBeVisible();
            await expect(addToCartBtn).toBeEnabled();
        }
    });

    test('Test_15',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const filterDropdown = page.locator('[data-test="product-sort-container"]');
        await expect(filterDropdown).toBeVisible();
        await expect(filterDropdown).toHaveValue('az');

        const productNames= await page.locator('.inventory_item_name').allTextContents();
        const expectedNames= [...productNames].sort((a,b)=>a.localeCompare(b));
        expect(productNames).toEqual(expectedNames);

    });

    test('Test_16',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const filterDropdown = page.locator('[data-test="product-sort-container"]');
        await expect(filterDropdown).toBeVisible();
        await filterDropdown.selectOption('za');
        await expect(filterDropdown).toHaveValue('za');

        const productNames= await page.locator('.inventory_item_name').allTextContents();
        const expectedNames= [...productNames].sort((a,b)=>b.localeCompare(a));
        expect(productNames).toEqual(expectedNames);

    })

    test('Test_17',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const filterDropdown = page.locator('[data-test="product-sort-container"]');
        await expect(filterDropdown).toBeVisible();
        await filterDropdown.selectOption('lohi');
        await expect(filterDropdown).toHaveValue('lohi');

        const prices= await page.locator('.inventory_item_price').allTextContents();

        const actualPrices = prices.map(price => parseFloat(price.replace('$', '')));

        const expectedSortedPrices = [...actualPrices].sort((a, b) => a - b);
        expect(actualPrices).toEqual(expectedSortedPrices);
    });

    test('Test_18',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const filterDropdown = page.locator('[data-test="product-sort-container"]');
        await expect(filterDropdown).toBeVisible();
        await filterDropdown.selectOption('hilo');
        await expect(filterDropdown).toHaveValue('hilo');

        const prices= await page.locator('.inventory_item_price').allTextContents();

        const actualPrices = prices.map(price => parseFloat(price.replace('$', '')));

        const expectedSortedPrices = [...actualPrices].sort((a, b) => b - a);
        expect(actualPrices).toEqual(expectedSortedPrices);
    });

    test('Test_19',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const card1= page.locator('.inventory_item', { hasText: 'Sauce Labs Onesie' });
        const atcBtn1=card1.locator('button.btn_inventory');
        
        await expect(atcBtn1).toHaveText('Add to cart');
        await expect(atcBtn1).toHaveClass(/btn_primary/);
        await atcBtn1.click();

        await expect(atcBtn1).toHaveText('Remove');
        await expect(atcBtn1).toHaveClass(/btn_secondary/);

        const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        await expect(cartBadge).toBeVisible();
        await expect(cartBadge).toHaveText('1');


    });

    test('Test_20',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const card1 = page.locator('.inventory_item', { hasText: 'Sauce Labs Onesie' });
        const actionButton = card1.locator('button.btn_inventory');
        const cartBadge = page.locator('[data-test="shopping-cart-badge"]');

        await actionButton.click();
        await expect(actionButton).toHaveText('Remove');
        await expect(cartBadge).toHaveText('1');

        await actionButton.click();
        await expect(actionButton).toHaveText('Add to cart');
        await expect(actionButton).toHaveClass(/btn_primary/);

        await expect(cartBadge).toBeHidden ();
        
    });

    test('Test_21',async({page})=>{
        await expect(page).toHaveURL(process.env.PRODUCTS_URL);
        const card1=page.locator('[data-test="inventory-item"]',{hasText:'Sauce Labs Backpack'});
        const card2=page.locator('[data-test="inventory-item"]',{hasText:'Sauce Labs Bike Light'});
        
        const Btn1=card1.locator('button.btn_inventory');
        const Btn2=card2.locator('button.btn_inventory');

        const cartBadge= page.locator('[data-test="shopping-cart-link"]');

        await Btn1.click();
        await expect(Btn1).toHaveText('Remove');
        await expect(Btn1).toHaveClass(/btn_secondary/);
        await expect(cartBadge).toHaveText('1');
        await Btn2.click();
        await expect(Btn2).toHaveText('Remove');
        await expect(Btn2).toHaveClass(/btn_secondary/);
        await expect(cartBadge).toHaveText('2');
        
    });
});