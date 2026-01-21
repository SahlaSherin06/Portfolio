import React from 'react'
import HomeHero from './components/HomeHero'
import Navbar from './components/Navbar'
import Highlights from './components/Highlights'
import ProjectsPage from './components/Projects'
import ContactPage from './components/Contact'
import Footer from './components/Footer'
import AboutPage from './components/About'

function page() {
  return (
    <div>
       <HomeHero/>
       <Navbar/>
       <AboutPage/>
       <Highlights/>
       <ProjectsPage/>
       <ContactPage/>
       <Footer/>
    </div>
  )
}

export default page
