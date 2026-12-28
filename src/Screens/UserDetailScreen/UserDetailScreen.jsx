import React, { useContext } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { UserDetailContext } from '../../Context/UserDetailContext'
import { UsersContext } from '../../Context/UsersContext'
import { GiAce } from "react-icons/gi";


export default function UserDetailScreen() {
    const parametros = useParams()
    const navigate = useNavigate()

    if( !parametros.user_id || isNaN(parametros.user_id)){
        return <div>
            <h2>El id de usuario proporcionado NO es valido</h2>
            <Link to={'/'}>Volver a inicio</Link>
        </div>
    }

    const {user_selected} = useContext(UserDetailContext)

    const {eliminarUsuarioPorId} = useContext(UsersContext)

    function onDeleteUser (){
        eliminarUsuarioPorId(user_selected.id)
        navigate('/')
    }

    if(!user_selected){
        return <div>
            <h2>Usuario no encontrado</h2>
            <Link to={'/'}>Volver a inicio</Link>
        </div>
    }
    return (
        <div>
            <h1>{user_selected.nombre} <GiAce /></h1>
            <button onClick={onDeleteUser}>Eliminar</button>
        </div>
    )
}
