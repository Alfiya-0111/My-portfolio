import React from 'react'

import Home from './Pages/Home'

import { BrowserRouter,Routes,Route } from 'react-router'
import About from './Pages/About'
import Skills from './Pages/Skills'
import Projetc from './Pages/Projetc'
import Contact from './Pages/Contact'

function App() {
  return (
    <>

    <BrowserRouter>

    <Routes>
      <Route path="/" element={ <Home/>}/>
      <Route path='/about' element={ 
              <About />
           }/>
      <Route path='/skills' element={<Skills/>}/>
      <Route path='/project' element={<Projetc/>}/>
      <Route path="/contact" element={<Contact/>} />
    </Routes>
    </BrowserRouter>
    {/* <Nav/> */}
   {/* <Home/> */}
  
    </>
  )
}

export default App
