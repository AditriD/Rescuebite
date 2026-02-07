// rescuebite/src/pages/restaurant/Dashboard.tsx
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import MapView from '../../components/MapView'
import DonationCard from '../../components/DonationCard'
import StatsCard from '../../components/StatsCard'
import { mockDonations } from '../../data/mockData'
import { Button } from '../../components/ui/button'
import { Plus, Package, MapPin, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

export default function RestaurantDashboard() {
  const { user } = useContext(AuthContext)

  const handleCreateDonation = () => {
    toast.success('Donation form would open here!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-green-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent">
                Welcome back, {user?.name || 'Restaurant'}
              </h1>
              <p className="text-gray-600 mt-2">Manage your food donations and track impact</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 rounded-xl">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-green-800">FSSAI Verified</span>
              </div>
              <Button onClick={handleCreateDonation} className="h-12 px-8 shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                New Donation
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
            <StatsCard />
          </div>
          
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <MapPin className="w-8 h-8 mr-3 text-green-500" />
              Nearby NGOs
            </h2>
            <MapView />
          </div>
        </div>

        {/* Donations */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <Package className="w-8 h-8 mr-3 text-amber-500" />
              Your Donations
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>Updated 2 mins ago</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDonations.map(donation => (
              <DonationCard key={donation.id} donation={donation} role="restaurant" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}