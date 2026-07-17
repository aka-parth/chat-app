import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import Chat from './pages/Chat'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
const App = () => {
  return (
    <>
      <Routes>
        <Route path='/login' element={<Login/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/chat' element={<Chat/>}/>
      </Routes>
      
    </>
  )
}

export default App