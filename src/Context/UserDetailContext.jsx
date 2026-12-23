import { createContext, useContext } from "react";
import { Outlet, useParams } from "react-router";
import { UsersContext } from "./UsersContext";

export const UserDetailContext = createContext()

export function UserDetailContextProvider (){

    const {user_id} = useParams() 

    const {buscarUsuarioPorId} = useContext(UsersContext)

    const user_selected = buscarUsuarioPorId(user_id)


    const providerValues = {
        user_selected: user_selected
    }
    return (
        <UserDetailContext.Provider value={providerValues}>
            <Outlet/>
        </UserDetailContext.Provider>
    )
}