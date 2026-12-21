import { createContext } from "react";
import { Outlet } from "react-router";

export const UserDetailContext = createContext()

export function UserDetailContextProvider (){
    const providerValues = {}
    console.log("hola")
    return (
        <UserDetailContext.Provider value={providerValues}>
            <Outlet/>
        </UserDetailContext.Provider>
    )
}