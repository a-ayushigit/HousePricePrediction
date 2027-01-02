import { useState } from 'react'
import './App.css'

import PredictionPage from './pages/PredictionPage'
import PredictionHistory from './pages/PredictionHistory'
import { Route, BrowserRouter, Routes } from 'react-router'
import axios from 'axios';
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import IndexPage from './pages/IndexPage'
axios.defaults.baseURL = "http://localhost:8000/";//so that we dont have to write theentire address again and again 
axios.defaults.withCredentials = true;


function App() {

  return (
    <>
 <BrowserRouter>
     <Routes>
      <Route element={<Layout />}>

        <Route index path="/" element={<IndexPage />} />
        <Route path="/predict" element={<PredictionPage/>}/>
        <Route path="/predictions" element={<PredictionHistory/>}/>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
    </Route>
</Routes>

 </BrowserRouter>
    </>
  )
}

export default App
