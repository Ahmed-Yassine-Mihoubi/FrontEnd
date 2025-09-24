import { createContext, useContext, useEffect, useState } from "react";
import type{ Usertype as User } from "../types/userTypes";
import { addUser, getUsers } from "../services/userServices";

import { type ReactNode } from "react";

const authcontext = createContext<any>(null)

const AuthContext = ({children}: {children: ReactNode})=>{

    const [authInfo, setAuthInfo] = useState<User | null>(()=>{
        const storedUser = JSON.parse(localStorage.getItem('authInfo') ?? 'null')
        if (storedUser){
            return storedUser
        }
        return null
    })

    useEffect(()=>{
        localStorage.setItem('authInfo', JSON.stringify(authInfo))
    },[authInfo])

    const login =async (email: string, password: string): Promise<void> => {
        if(!email || !password) return
        try{
            const res = await getUsers({email, password})
            if(res[0]){
                setAuthInfo(res[0])
            }
        }catch(err){
            console.log(err)
            throw new Error('invalid credentials')
        }
    }

    const logout = ():void=>{
        alert('logged out successfully')
        setAuthInfo(null)
    }

    const register = async (user: User): Promise<boolean> => {
        try{
            await addUser(user)
            return true
        }catch(err){
            console.log(err)
            return false
        }
    }

    return(
        <authcontext.Provider value={{authInfo, login, logout, register}}>
            {children}
        </authcontext.Provider>
    )
}

export function useAuth(){
    return useContext(authcontext)
}

export default AuthContext