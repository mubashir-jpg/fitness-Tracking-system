
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './assets/component/Login'
import Navbar from './assets/component/Navbar'
import Register from './assets/component/Register'
import Dashboard from './assets/component/Dashboard'
import Fitness_form from './assets/component/Fitness_form'
import Goal from './assets/component/Goal'
import Measurement from './assets/component/Measurement'


function App() {

  return (

    <>
    <Navbar/>
        <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
         <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/fitness_form' element={<Fitness_form/>}/>
      <Route path='/goal' element={<Goal/>}/>
      <Route  path='/measurement' element={<Measurement/>}/>
      </Routes>
   

    </>

  )
}

export default App
