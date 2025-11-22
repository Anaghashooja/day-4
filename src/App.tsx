import React from 'react'
import { BrowserRouter as Router ,Route, Routes  } from 'react-router-dom'
 
import './App.css'
import Employeedata from './assets/pages/employee'

function App() {
  

  return (
    <>
    <Router>
     < Routes>
     <Route path='/' element={<div>Home Page</div>} />
      <Route path='/employee' element={<Employeedata/>} />
     </Routes>
    </Router></>
      
)}

export default App
