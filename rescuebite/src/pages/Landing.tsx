// rescuebite/src/pages/Landing.tsx

import { useState } from 'react'
import { ArrowRight, Play, Users, Leaf, Package } from 'lucide-react'
import StatsCard from '../components/StatsCard'
import DonationCard from '../components/DonationCard'
import MapView from '../components/MapView'
import { mockDonations } from '../data/mockData'
import { Button } from '../components/ui/button'

export default function Landing() {
  const [activeRole, setActiveRole] = useState<'restaurant' | 'ngo' | 'donor'>('restaurant')

  const roles = [
    {
      type: 'restaurant' as const,
      title: 'Restaurants',
      description: 'Donate surplus food safely and get FSSAI verification badge',
      icon: '🍽️'
    },
    {
      type: 'ngo' as const,
      title: 'NGOs',
      description: 'Claim verified donations from trusted restaurants near you',
      icon: '🏥'
    },
    {
      type: 'donor' as const,
      title: 'Donors',
      description: 'Support food rescue missions and track your impact',
      icon: '🧍‍♀️'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="pt-32 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-600 via-green-500 to-amber-500 bg-clip-text text-transparent mb-6 leading-tight">
            Rescue Surplus Food.
            <span className="block">Save Lives Daily.</span>
          </h1>
          
          <p className="mx-auto max-w-3xl text-xl text-gray-600 mb-12 leading-relaxed">
            Connect verified restaurants with legitimate NGOs to redistribute surplus food.
            Reduce waste. Feed communities. Track every impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button size="lg" className="text-lg px-8 h-14 shadow-xl">
              Start Rescuing Food
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 h-14">
              See Impact Stats
            </Button>
          </div>

          <div className="flex justify-center items-center space-x-4 mt-16">
            <div className="flex items-center space-x-2 text-green-600">
              <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
              <span className="text-sm font-medium">FSSAI Verified</span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center space-x-2 text-green-600">
              <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
              <span className="text-sm font-medium">Govt Registered NGOs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsCard />
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
              How RescueBite Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Verified restaurants donate. Legitimate NGOs claim. Food gets saved. Simple.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { step: 1, title: 'Donate Surplus', desc: 'Restaurants list food with expiry times' },
              { step: 2, title: 'NGOs Claim', desc: 'Verified NGOs see nearby donations on map' },
              { step: 3, title: 'Impact Tracked', desc: 'Every donation monitored and celebrated' }
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-green-100 group-hover:bg-green-200 rounded-2xl flex items-center justify-center transition-colors">
                  <span className="text-2xl font-bold text-green-600">{step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent mb-6">
              Choose Your Role
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Whether you're a restaurant with surplus or NGO fighting hunger, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role) => (
              <div
                key={role.type}
                onClick={() => setActiveRole(role.type)}
                className={cn(
                  "group cursor-pointer p-8 rounded-2xl border-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 h-full",
                  activeRole === role.type
                    ? "border-green-500 bg-green-50 shadow-xl"
                    : "border-gray-200 hover:border-green-300"
                )}
              >
                <div className="text-4xl mb-6">{role.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{role.title}</h3>
                <p className="text-gray-600 mb-8">{role.description}</p>
                <div className="flex items-center space-x-2 text-green-600 font-medium">
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Donations */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Available Donations
            </h2>
            <p className="text-xl text-gray-600">Help these donations find their way to those in need</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {mockDonations.slice(0, 3).map((donation) => (
              <DonationCard key={donation.id} donation={donation} role="ngo" />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="text-lg px-12 h-16 shadow-xl">
              View All Donations
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MapView />
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-gradient-to-r from-green-600 to-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl mb-12 opacity-90 leading-relaxed">
            Join thousands of restaurants and NGOs already saving food every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-12 h-16 bg-white text-green-600 hover:bg-gray-100 shadow-2xl">
              Start Donating
            </Button>
            <Button size="lg" className="text-lg px-12 h-16 shadow-2xl">
              Join as NGO
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}