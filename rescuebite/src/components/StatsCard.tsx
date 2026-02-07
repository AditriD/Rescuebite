// rescuebite/src/components/StatsCard.tsx

import { TrendingUp, Users, Package, Leaf, Award } from 'lucide-react'
import { mockStats } from '../data/mockData'

const stats = [
  {
    name: 'Total Donations',
    value: mockStats.totalDonations.toLocaleString(),
    change: '+12%',
    icon: Package,
    color: 'from-green-500 to-amber-500'
  },
  {
    name: 'Food Saved (KG)',
    value: mockStats.kgSaved.toLocaleString(),
    change: '+28%',
    icon: Leaf,
    color: 'from-emerald-500 to-green-500'
  },
  {
    name: 'Active NGOs',
    value: mockStats.ngosActive.toString(),
    change: '+3',
    icon: Users,
    color: 'from-blue-500 to-indigo-500'
  },
  {
    name: 'Active Restaurants',
    value: mockStats.restaurantsActive.toString(),
    change: '+5',
    icon: TrendingUp,
    color: 'from-purple-500 to-pink-500'
  }
]

export default function StatsCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={stat.name}
          className="group bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/50 hover:border-green-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="p-4 bg-gradient-to-br rounded-xl group-hover:scale-110 transition-transform duration-300"
                 style={{ backgroundImage: `linear-gradient(135deg, ${stat.color})` }}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-500'}`}>
                {stat.change}
              </span>
            </div>
          </div>
          
          <p className="mt-4 text-gray-600 font-medium text-sm">{stat.name}</p>
          
          <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r rounded-full transition-all duration-500"
              style={{ 
                backgroundImage: `linear-gradient(90deg, ${stat.color})`,
                width: `${Math.random() * 40 + 60}%`
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}