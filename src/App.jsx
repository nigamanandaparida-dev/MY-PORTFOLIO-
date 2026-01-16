import React from 'react'
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from './Components/Home'
import Collection from './Components/Collection';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
