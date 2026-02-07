// rescuebite/src/components/Navbar.tsx

import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, User, LogOut } from 'lucide-react'
import { Button } from './ui/button'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileOpen(false)
  }

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-amber-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">🍽️</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent">
                RescueBite
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!user ? (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">Login</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard
                </span>
                <Button onClick={handleLogout} variant="ghost" size="sm">
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-green-100">
          <div className="px-4 pt-2 pb-3 space-y-1">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-green-700 bg-green-100"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 rounded-md text-base font-medium text-green-700 bg-green-100"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    const paths = {
                      restaurant: '/restaurant/dashboard',
                      ngo: '/ngo/dashboard',
                      donor: '/donor/dashboard',
                      admin: '/admin/dashboard'
                    }
                    navigate(paths[user.role as keyof typeof paths])
                    setMobileOpen(false)
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-green-700 bg-green-100 flex items-center"
                >
                  <User className="w-5 h-5 mr-2" />
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-700 bg-red-100 flex items-center"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}