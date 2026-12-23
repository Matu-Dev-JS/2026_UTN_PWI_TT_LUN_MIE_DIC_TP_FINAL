import { createContext, useState } from "react";
import useUsersList from "../hooks/useUsersList";


//Creamos el contexto
export const UsersContext = createContext()

export function UsersContextProvider ({children}){
    const {
        eliminarUsuarioPorId, 
        toggleSeleccionUsuarioPorId,
        eliminarSeleccionados,
        eliminarUsuarios,
        crearUsuario,
        buscarUsuarioPorId,
        cantidad_seleccionados,
        usuarios
    } = useUsersList()


    
    const providerValues = {
        eliminarUsuarioPorId, 
        toggleSeleccionUsuarioPorId,
        eliminarSeleccionados,
        eliminarUsuarios,
        crearUsuario,
        buscarUsuarioPorId,
        cantidad_seleccionados,
        usuarios
    }

    return (
        <UsersContext.Provider value={providerValues}>
            {children}
        </UsersContext.Provider>
    )
}

