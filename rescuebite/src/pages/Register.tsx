// rescuebite/src/pages/Register.tsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Restaurant, Shield, Heart, User, Mail, Phone, MapPin, Key, Award, FileText } from 'lucide-react'
import { Button } from '../components/ui/button'
import toast from 'react-hot-toast'

const roleConfigs = {
  restaurant: {
    title: 'Restaurant Registration',
    subtitle: 'FSSAI verification required for trust',
    fields: [
      { key: 'restaurantName', label: 'Restaurant Name', icon: Restaurant, required: true },
      { key: 'ownerName', label: 'Owner/Manager Name', icon: User, required: true },
      { key: 'email', label: 'Email', icon: Mail, type: 'email', required: true },
      { key: 'phone', label: 'Phone Number', icon: Phone, required: true },
      { key: 'address', label: 'Address', icon: MapPin, required: true },
      { key: 'fssaiNumber', label: 'FSSAI Registration Number*', icon: Award, required: true },
      { key: 'password', label: 'Password', icon: Key, type: 'password', required: true }
    ]
  },
  ngo: {
    title: 'NGO Registration',
    subtitle: 'Government registration proof required',
    fields: [
      { key: 'ngoName', label: 'NGO Name', icon: Shield, required: true },
      { key: 'email', label: 'Email', icon: Mail, type: 'email', required: true },
      { key: 'phone', label: 'Phone Number', icon: Phone, required: true },
      { key: 'address', label: 'Address', icon: MapPin, required: true },
      { key: 'ngoType', label: 'NGO Type', icon: FileText, type: 'select', options: ['Trust', 'Society', 'Section 8'], required: true },
      { key: 'govRegNumber', label: 'Government Registration Number*', icon: Award, required: true },
      { key: 'certificateNumber', label: '12A/80G Certificate (optional)', icon: FileText },
      { key: 'password', label: 'Password', icon: Key, type: 'password', required: true }
    ]
  },
  donor: {
    title: 'Donor Registration',
    subtitle: 'No verification needed - start helping immediately',
    fields: [
      { key: 'fullName', label: 'Full Name', icon: User, required: true },
      { key: 'email', label: 'Email', icon: Mail, type: 'email', required: true },
      { key: 'phone', label: 'Phone Number', icon: Phone, required: true },
      { key: 'address', label: 'Address', icon: MapPin, required: true },
      { key: 'password', label: 'Password', icon: Key, type: 'password', required: true }
    ]
  }
}

export default function Register() {
  const [role, setRole] = useState<'restaurant' | 'ngo' | 'donor'>('restaurant')
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [currentStep, setCurrentStep] = useState(0)
  const { register } = useAuth()
  const navigate = useNavigate()

  const config = roleConfigs[role]
  const totalSteps = Math.ceil(config.fields.length / 3)

  const updateField = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      register(formData, role)
      toast.success('Account created successfully! Redirecting...')
      setTimeout(() => {
        const paths = {
          restaurant: '/restaurant/dashboard',
          ngo: '/ngo/dashboard',
          donor: '/donor/dashboard'
        }
        navigate(paths[role])
      }, 1500)
    } catch (error) {
      toast.error('Registration failed')
    }
  }

  const FieldInput = ({ field }: { field: typeof config.fields[0] }) => {
    const Icon = field.icon
    const value = formData[field.key] || ''

    if (field.type === 'select') {
      return (
        <select
          value={value}
          onChange={(e) => updateField(field.key, e.target.value)}
          className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
          required={field.required}
        >
          <option value="">Select {field.label.toLowerCase()}</option>
          {(field.options as string[]).map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      )
    }

    return (
      <input
        type={field.type || 'text'}
        value={value}
        onChange={(e) => updateField(field.key, e.target.value)}
        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white/50"
        placeholder={`Enter ${field.label.toLowerCase()}`}
        required={field.required}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-green-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-amber-500 p-8 text-white text-center">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center absolute left-6 top-6 text-white/90 hover:text-white"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            
            <div className="w-20 h-20 mx-auto mb-6 bg-white/20 rounded-2xl flex items-center justify-center">
              {role === 'restaurant' && <Restaurant className="w-10 h-10" />}
              {role === 'ngo' && <Shield className="w-10 h-10" />}
              {role === 'donor' && <Heart className="w-10 h-10" />}
            </div>
            
            <h1 className="text-3xl font-bold mb-2">{config.title}</h1>
            <p className="opacity-90">{config.subtitle}</p>
            
            <div className="flex justify-center mt-8 space-x-1 text-sm">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300",
                    currentStep >= i ? 'bg-white scale-125 shadow-lg' : 'bg-white/50'
                  )}
                />
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {config.fields
                  .slice(currentStep * 3, (currentStep + 1) * 3)
                  .map((field) => (
                    <div key={field.key} className="space-y-2">
                      <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                        <Icon className="w-4 h-4" />
                        <span>{field.label}</span>
                        {field.required && <span className="text-red-500">*</span>}
                      </label>
                      <div className="relative">
                        <FieldInput field={field} />
                      </div>
                    </div>
                  ))}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                {currentStep > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    Previous
                  </Button>
                )}
                
                {currentStep === totalSteps - 1 ? (
                  <Button type="submit" className="ml-auto w-48 h-14 text-lg font-semibold shadow-xl">
                    Complete Registration
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="ml-auto w-48 h-14 text-lg font-semibold"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    disabled={Object.values(formData).slice(currentStep * 3, (currentStep + 1) * 3).some(v => !v)}
                  >
                    Next Step
                  </Button>
                )}
              </div>
            </form>

            {/* Role Switcher */}
            <div className="mt-12 pt-8 border-t border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                Register as different role?
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { type: 'restaurant' as const, icon: Restaurant, label: 'Restaurant' },
                  { type: 'ngo' as const, icon: Shield, label: 'NGO' },
                  { type: 'donor' as const, icon: Heart, label: 'Donor' }
                ].map(({ type, icon: Icon, label }) => (
                  <button
                    key={type}
                    onClick={() => {
                      setRole(type)
                      setCurrentStep(0)
                      setFormData({})
                    }}
                    className={cn(
                      'flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1 h-full',
                      role === type
                        ? 'border-green-500 bg-green-50 shadow-lg'
                        : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                    )}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-amber-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}