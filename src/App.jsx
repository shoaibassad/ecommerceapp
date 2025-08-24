import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import Login from './Pages/Login.jsx'
import Products from './Pages/Products.jsx'
import Productdetails from './Pages/Productdetails.jsx'
import Navbar from './Component/Navbar.jsx'
import Footer from './Component/Footer.jsx'
import About from './Pages/About.jsx'
const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/product/:id' element={<Productdetails/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/About' element={<About/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
