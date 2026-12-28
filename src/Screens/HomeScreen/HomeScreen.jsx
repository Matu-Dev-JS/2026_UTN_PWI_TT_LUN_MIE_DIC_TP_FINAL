import React from 'react'
import UserList from '../../Components/UsersList/UserList'

export default function HomeScreen() {
  return (
    <main className="home-container">
      <h1 className="home-title">Bienvenido</h1>
      <UserList />
    </main>
  )
}
