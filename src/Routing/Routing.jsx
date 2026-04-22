import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from '../Components/Header'
import  Category  from '../Pages/Category'
import CategpryDetail from '../Pages/CategpryDetail'
import LandingPage from '../Pages/LandingPage'
import MealDetail from '../Pages/MealDetail'

const Routing = () => {
  return (
    <>
   <Header />

<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/category/:id" element={<CategpryDetail />} />
  <Route path="/meal/:id" element={<MealDetail />} />
</Routes>
    </>
  )
}

export default Routing