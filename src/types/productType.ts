export enum Category{
    electronices,
    gadgets,
    sport,
    clothes,
    cosmetics
}
export interface ProductType{
    _id?: string,
    title: string,
    desription?: string,
    price: number,
    stock: number,
    rating: number,
    imgURL: string,
    category: Category
}