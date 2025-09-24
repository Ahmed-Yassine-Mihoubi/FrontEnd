import axios from 'axios'
import type { Usertype as User } from '../types/userTypes'

const apiUrl = import.meta.env.VITE_API_URL

export async function getUsers(query: any): Promise<Array<User>>{
    try{
        const res= await axios.get<Array<User>>(`${apiUrl}/users`, {params: query})
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}

export async function addUser(user:User): Promise<string>{
    try{
        const res = await axios.post<string>(`${apiUrl}/users`, user)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}
export async function editUser(user:User, id: string): Promise<string> {
    try{
        const res = await axios.put<string>(`${apiUrl}/users/${id}`, user)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}

export async function deleteUser(id:string): Promise<string>{
    try{
        const res = await axios.delete<string>(`${apiUrl}/users/${id}`)
        return res.data
    }catch(err){
        console.error(err)
        throw new Error(err as string)
    }
}