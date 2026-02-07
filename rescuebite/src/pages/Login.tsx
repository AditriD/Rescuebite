// rescuebite/src/pages/Login.tsx

import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, User, ChevronLeft, Restaurant, Heart, Shield } from 'lucide-react'
import { Button } from '../components/ui/button'
import toast from 'react-hot-toast'

export default function Login() {
  const [role, setRole] = useState<'restaurant' | 'ngo' | 'donor' | 'admin'>('restaurant')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      login(email, password, role)
      const dashboardPaths = {
        restaurant: '/restaurant/dashboard',
        ngo: '/ngo/dashboard',
        donor: '/donor/dashboard',
        admin: '/admin/dashboard'
      }
      navigate(dashboardPaths[role])
      toast.success('Welcome back!')
    } catch (error) {
      toast.error('Invalid credentials')
    }
  }

  const roleIcons = {
    restaurant: Restaurant,
    ngo: Shield,
    donor: Heart,
    admin: User
  }

  const RoleIcon = roleIcons[role]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-green-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 sm:p-12">
          <div className="text-center mb-8">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-500 to-amber-500 rounded-2xl flex items-center justify-center">
              <RoleIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">{getRoleName(role)} Login</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/50"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
              Sign In as {getRoleName(role)}
            </Button>
          </form>

          <div className="mt-8 space-y-4">
            {Object.entries(roleIcons).map(([roleKey, Icon]) => {
              const currentRole = roleKey as keyof typeof roleIcons
              if (currentRole === role) return null
              
              return (
                <button
                  key={roleKey}
                  onClick={() => setRole(currentRole)}
                  className="w-full flex items-center p-4 rounded-xl hover:bg-green-50 hover:border-green-200 border-2 border-transparent hover:border-green-200 transition-all duration-200 group"
                >
                  <Icon className="w-6 h-6 text-green-600 mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-medium text-left">
                    Sign in as {getRoleName(currentRole)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/register')}
                className="font-semibold text-green-600 hover:text-green-700 transition-colors"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function getRoleName(role: string): string {
  const names: Record<string, string> = {
    restaurant: 'Restaurant',
    ngo: 'NGO',
    donor: 'Donor',
    admin: 'Admin'
  }
  return names[role] || role
}