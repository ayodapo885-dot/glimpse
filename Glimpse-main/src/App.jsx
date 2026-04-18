import React from 'react'
import Navbarcomp from './Navbar'
import  Home from './Home'
import SimpleSlider from './Home'
import 'bootstrap/dist/css/bootstrap.min.css'
import Footer from './footer'
import  Service from './service'
import Contact from './contact'
import { Route, Routes } from 'react-router'
import Buttonc from './button'
import About from './about'

const App = () => {
  return (
   <div>
    <Navbarcomp/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='about' element={<About/>}/>
    <Route path='contact' element={<Contact/>}/>
    <Route path='service' element={<Service/>}/>
     <Route path='buttonc' element={<Buttonc/>}/>
   </Routes>
    <Footer/>
   
   </div>
  )
}

export default App