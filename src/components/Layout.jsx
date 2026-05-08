import React from 'react'
import Header from '../page/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../page/Footer'

const Layout = () => {
  return (
    <>
    <Header/>
    <main>
      <Outlet/>
    </main>
    <Footer/>
    </>
  )
}

export default Layout