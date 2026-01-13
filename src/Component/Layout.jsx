import React from 'react'
import Nav from './Nav'
import Footer from './Footer'

function Layout({children}) {
  return (
    <>
    <Nav/>
    <div className='content'>
        {children}
    </div>
    <Footer/>
    </>
  )
}

export default Layout