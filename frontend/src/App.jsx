import React from 'react'
import ContactForm from "./components/form"
import Navbar from "./components/Navbar"
import Footer from './components/footer'
import Features from './components/Features'
import Hero from './components/Hero'
import Service from './components/Service'
function App() {
  

  return (
    <div >
      <Navbar />
      <Hero />
      <Features />
      <Service />
      <ContactForm />
      <Footer />
      
    </div>
  )
}

export default App
