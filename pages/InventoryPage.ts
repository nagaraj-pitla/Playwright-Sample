import { type Locator, type Page } from "@playwright/test";
import {BasePage} from './BasePage';
import { Header } from './components/Header';

export class InventoryPage extends BasePage {
    readonly pageTitle:Locator;
    readonly inventoryItems:Locator;
    // readonly cartBadge:Locator
    protected readonly path:string='/';
    readonly header: Header;

    constructor(page:Page) {
        super(page);
        this.pageTitle = page.getByTestId('title');
        this.inventoryItems = page.getByTestId('inventory-item');
        // this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.header=new Header(page);
    }
    
    async addToCart(productName:string):Promise<void> {
        await this.inventoryItems
        .filter({hasText:productName})
        .getByRole('button',{name:'Add to cart'}).click();
    }

}