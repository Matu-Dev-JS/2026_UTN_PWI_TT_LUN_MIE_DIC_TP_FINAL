import React, { useEffect, useState } from 'react'
import './index.css'
import LoginForm from './Components/LoginForm/LoginForm'
import UserList from './Components/UsersList/UserList'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import UserDetailScreen from './Screens/UserDetailScreen/UserDetailScreen'
import { UserDetailContextProvider } from './Context/UserDetailContext'
import Sidebar from './Components/Sidebar/Sidebar'


export default function App() {

 
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Routes>
          <Route 
            path='/' 
            element={<HomeScreen/>}
          />
          <Route 
            path='/login'
            element={<LoginScreen/>}
          />
          

          <Route element={<UserDetailContextProvider/>}>
            <Route 
              path='/users/:user_id'
              element={<UserDetailScreen/>}
            />
            <Route 
              path='/users/:user_id/history'
              element={<UserDetailScreen/>}
            />
          </Route>
          
        </Routes>
      </div>
    </div>
  )
}



/* <div>
      <LoginForm/>
      <UserList/>
    </div> */