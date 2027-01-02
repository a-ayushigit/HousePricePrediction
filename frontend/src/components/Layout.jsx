import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router'
import Footer from './Footer'

const Layout = () => {
  return (
    <div className=" ">
        
        <Header className=" "/>
        
        
       
        
        <Outlet className=" h-full "/>
        
        
       
        <Footer className=""/>
       
        
       
        
        
    </div>
  )
}

export default Layout
