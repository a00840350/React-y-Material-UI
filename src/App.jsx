import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './views/Login'
import Profile from './views/Profile'
import AppBar from './components/AppBar'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <BrowserRouter>
      {isAuthenticated && <AppBar setIsAuthenticated={setIsAuthenticated} />}

      <Routes>
        <Route path="/" element={
          isAuthenticated ? <Profile /> : <Navigate to="/login" />
        } />

        <Route path="/login" element={
          <Login setIsAuthenticated={setIsAuthenticated} />
        } />
      </Routes>
    </BrowserRouter>
  )
}
