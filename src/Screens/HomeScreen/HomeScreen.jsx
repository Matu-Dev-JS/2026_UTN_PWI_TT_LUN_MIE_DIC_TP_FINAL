import React, { useContext } from 'react'
import UserList from '../../Components/UsersList/UserList'
import { UsersContext } from '../../Context/UsersContext'

export default function HomeScreen() {

  return (
    <div>
        <h1>Bienvenido</h1>
        <UserList/>
    </div>
  )
}
