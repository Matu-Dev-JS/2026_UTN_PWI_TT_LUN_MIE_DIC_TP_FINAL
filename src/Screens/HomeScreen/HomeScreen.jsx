import React, { useContext } from 'react'
import UserList from '../../Components/UsersList/UserList'
import { UsersContext } from '../../Context/UsersContext'
import ProductCard from '../../Components/ProductCard/ProductCard'

export default function HomeScreen() {

  return (
    <div>
        <h1>Bienvenido</h1>
        <UserList/>

        <ProductCard description='test' price={200} title='test 1' descuento={5} esPremium={true}/>
    </div>
  )
}
