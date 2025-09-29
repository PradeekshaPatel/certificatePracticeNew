import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  return (
    <nav className="navbar">
      <h1>Admin Portal</h1>
      <div>
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'active' : ''}
        >
          Dashboard
        </Link>
        <Link 
          to="/certifications" 
          className={location.pathname === '/certifications' ? 'active' : ''}
        >
          Certifications
        </Link>
      </div>
      <div className="user-info">
        <span>Welcome, {user?.name}</span>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar


