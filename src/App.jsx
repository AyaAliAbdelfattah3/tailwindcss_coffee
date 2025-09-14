import React from 'react'
import NavBar from './components/NavBar'
import Home from './components/Home'
import Menue from './components/Menue'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <NavBar/>
      <Home/>
      <Menue/>
      <Gallery/>
      <Testimonials/>
     <Contact />
     <Footer/>
    </div>
  )
}

export default App

