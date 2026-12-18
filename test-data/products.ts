import productsJson  from './products.json'

export interface Product {
    readonly name:string;
    readonly price:string;
}
export const products:Product[] = productsJson
