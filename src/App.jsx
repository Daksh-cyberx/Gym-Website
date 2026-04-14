import React from 'react'
import Navbar from './gym-website/Navbar'
import Home from './gym-website/Home'
import About from './gym-website/About'
import Services from './gym-website/Services'
import Blog from './gym-website/Blog'
import Contact from './gym-website/Contact'
import './App.css'



const App = () => {
  return (
    <>
    <Navbar/>
    <Home/>
    <About/>
    <Services/>
    <Blog/>
    <Contact/>
    </>
  )
}

export default App