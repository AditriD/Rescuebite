// rescuebite/src/pages/ngo/Dashboard.tsx


import MapView from '../../components/MapView'
import DonationCard from '../../components/DonationCard'
import StatsCard from '../../components/StatsCard'
import { mockDonations } from '../../data/mockData'
import { Button } from '../../components/ui/button'
import { ShieldCheck, MapPin, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

export default function NgDashboard() {
  const handleClaimDonation = () => {
    toast.success('Donation claimed successfully!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-green-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent">
                NGO Dashboard
              </h1>
              <p className="text-gray-600 mt-2">Claim donations and track distribution</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-100 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-800">Verified NGO</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
            <StatsCard />
          </div>
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
            <MapView />
          </div>
        </div>

        {/* Available Donations */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Available Donations Nearby
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDonations.filter(d => d.status === 'available').map(donation => (
              <DonationCard key={donation.id} donation={donation} role="ngo" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}