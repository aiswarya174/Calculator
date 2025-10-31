import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Calculator from './pages/Calculator'
import Posts from './pages/Posts'
import ExpandPosts from'./pages/ExpandPosts'
function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/calculator' element={<Calculator/>}/>
        <Route path='/posts' element={<Posts/>}/>
        <Route path='/posts/:id' element={<ExpandPosts/>}/>
      </Routes>
    </>
  )
}

export default App


