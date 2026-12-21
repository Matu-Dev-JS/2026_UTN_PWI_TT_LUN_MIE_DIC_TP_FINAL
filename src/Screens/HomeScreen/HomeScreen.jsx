import React, { useContext } from 'react'
import UserList from '../../Components/UsersList/UserList'
import { UsersContext } from '../../Context/UsersContext'

export default function HomeScreen() {
  const {usuarios} = useContext(UsersContext)
  console.log("Contexto de usuarios", usuarios)
  return (
    <div>
        <h1>Bienvenido</h1>
        <UserList/>
    </div>
  )
}
