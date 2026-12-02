import {Page, Locator} from '@playwright/test';

export class ProductsPage{
    readonly page:Page;
    readonly productsTitle: Locator;
    readonly productItems: Locator;
    readonly productNames: Locator;
    readonly itemNames: Locator;
    readonly itemPrices: Locator;
    readonly filterDropdown: Locator;
    readonly prices: Locator;
    readonly card1: Locator;
    readonly card2: Locator;
    readonly actBtn1: Locator;
    readonly cartBadge: Locator;

    
    constructor (page:Page){
        this.page=page;
        this.productsTitle=page.locator('[data-test="title"]');
        this.productItems=page.locator('.inventory_item');
        this.productNames=page.locator('.inventory_item_name').allTextContents();
        this.filterDropdown=page.locator('[data-test="product-sort-container"]');
        this.prices=page.locator('.inventory_item_price').allTextContents();
        this.card1=page.locator('.inventory_item', { hasText: 'Sauce Labs Onesie' });
        this.card2=page.locator('[data-test="inventory-item"]',{hasText:'Sauce Labs Bike Light'});
        this.actBtn1=page.locator('button.btn_inventory');
        this.cartBadge=page.locator('[data-test="shopping-cart-link"]');

    }
}