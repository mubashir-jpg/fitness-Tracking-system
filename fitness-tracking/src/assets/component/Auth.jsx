import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import Fitness_form from './Fitness_form'
import Measurement from './Measurement'

export default function Auth() {
  return (
  <>
  
  <nav className="bg-gray-600 shadow-md">
 <div className="max-w-7xl mx-auto px-4 py-4 flex justify-end items-center">
    <div className="space-x-4">

      {/* <Link to="/" className="text-white  font-bold hover:text-indigo-300">Register</Link>
      <Link to="/login" className="text-white font-bold hover:text-indigo-300">Loign</Link> */}

         <Link to="/fitness_form" className="text-white font-bold hover:text-indigo-300">Fitness_Form</Link>
           <Link to="/goal" className="text-white font-bold hover:text-indigo-300">Goal</Link>
            <Link to="/measurement" className="text-white font-bold hover:text-indigo-300">Measurement</Link>
      <Link to="/dashboard" className="text-white font-bold hover:text-indigo-300">Dashboard</Link>
     
    </div>
    <div>
         <Routes>
  
      
   
    </Routes>
    </div>
</div>
</nav>
  </>
  )
}
