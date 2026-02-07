// rescuebite/src/components/DonationCard.tsx

import { useState } from 'react'
import { Clock, MapPin, Package, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from './ui/button'
import { mockDonations } from '../data/mockData'
import { cn } from '../lib/utils'

interface DonationCardProps {
  donation: typeof mockDonations[0]
  role: 'restaurant' | 'ngo' | 'donor' | 'admin'
}

const statusColors = {
  available: 'bg-green-100 text-green-800 border-green-200',
  claimed: 'bg-amber-100 text-amber-800 border-amber-200',
  completed: 'bg-blue-100 text-blue-800 border-blue-200',
  expired: 'bg-red-100 text-red-800 border-red-200'
}

export default function DonationCard({ donation, role }: DonationCardProps) {
  const [claimed, setClaimed] = useState(donation.status === 'claimed')

  const timeLeft = new Date(donation.expiresAt).getTime() - Date.now()
  const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24))

  const getActionButton = () => {
    switch (role) {
      case 'ngo':
        if (donation.status === 'available') {
          return (
            <Button 
              className="w-full"
              onClick={() => setClaimed(true)}
              disabled={claimed}
            >
              Claim Donation
            </Button>
          )
        }
        return <div className="text-sm text-gray-500">Already claimed</div>
      
      case 'restaurant':
      case 'donor':
        return <div className="text-sm text-gray-500">Your donation</div>
      
      default:
        return null
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-green-500 to-amber-500 rounded-lg">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">{donation.title}</h3>
              <p className="text-sm text-gray-600">{donation.donor.name}</p>
            </div>
          </div>
          
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-medium border",
            statusColors[donation.status]
          )}>
            {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
          </div>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">{donation.description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center space-x-3 text-sm">
            <Package className="w-4 h-4 text-green-500" />
            <span>{donation.quantity} kg available</span>
          </div>
          
          <div className="flex items-center space-x-3 text-sm">
            <Clock className="w-4 h-4 text-amber-500" />
            <span>{daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}</span>
          </div>

          <div className="flex items-center space-x-3 text-sm pt-2 border-t">
            <MapPin className="w-4 h-4 text-blue-500" />
            <span className="font-medium">{donation.location.address}</span>
          </div>
        </div>

        {getActionButton()}
      </div>
    </div>
  )
}