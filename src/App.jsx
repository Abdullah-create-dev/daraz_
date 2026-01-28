import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Cards from "./components/Cards"
import Ads from "./components/ads.jsx"
import Footer from "./components/Footer"




function App() {
  return (
    <>
      <Navbar />
      <Ads />
      <Cards />
      <Footer />
   </>
  )
}

export default App
