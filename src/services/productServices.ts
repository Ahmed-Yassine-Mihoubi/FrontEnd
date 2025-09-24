import axios from "axios";
import type { ProductType as Product } from "../types/productType";    
const apiUrl = import.meta.env.VITE_API_URL
export async function getProducts(query: any): Promise<Array<Product>>{
    try{
        const res= await axios.get<Array<Product>>(`${apiUrl}/products`, {params: query})
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}

export async function addProduct(product:Product): Promise<string>{
    try{
        const res = await axios.post<string>(`${apiUrl}/products`, product)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}
export async function editProduct(product:Product, id: string): Promise<string> {
    try{
        const res = await axios.put<string>(`${apiUrl}/products/${id}`, product)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}
export async function deleteProduct(id:string): Promise<string>{
    try{
        const res = await axios.delete<string>(`${apiUrl}/products/${id}`)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}