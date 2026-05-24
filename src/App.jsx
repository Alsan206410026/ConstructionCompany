import React from 'react'
import Home from './Frontend/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Frontend/About'
import Contact from './Frontend/Contact'
import Gallery from './Frontend/Gallery'
import Projects from './Frontend/Projects'
import Services from './Frontend/Services'
import AboutUs from './Frontend/AboutUS'
import AboutBackground from './Frontend/AboutBackground'
import AboutMd from './Frontend/AboutMd'
import AboutProfile from './Frontend/AboutProfile'
import ProjectDescription from './Frontend/ProjectDescription'

function App() {
  return (
    <>
      <Routes>

        <Route path='/' element={<Home />} />

        {/* Parent Route */}
        <Route path='/about' element={<About />}>

          {/* Default page when /about opens */}
          <Route index element={<AboutUs />} />

          {/* Child Routes */}
          <Route path='about-us' element={<AboutUs />} />
          <Route path='background' element={<AboutBackground />} />
          <Route path='company-profile' element={<AboutProfile />} />
          <Route path='md-biography' element={<AboutMd />} />

        </Route>

        <Route path='/contact' element={<Contact />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/projects' element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDescription />} />
        <Route path='/services' element={<Services />} />

      </Routes>
    </>
  )
}

export default App