import React from 'react'
import Home from './Home'
import Navbar from './Navbar'
import About from './About'
import Skills from './Skills'
import Project from './Project'
import Contact from './Contact'

const Collection = () => {
  return (
    <div>
      <Navbar />
      <About />
      <Skills />
      <Project />
      <Contact />
    </div>
  )
}

export default Collection
