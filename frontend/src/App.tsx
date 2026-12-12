import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from "./contexts/AuthContext";

import Login from './pages/Login'
import Signup from './pages/Signup'

import './App.css'

function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App