// rescuebite/src/components/MapView.tsx

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
import { mockDonations } from '../data/mockData'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function MapView() {
  const [position, setPosition] = useState<[number, number]>([13.0827, 80.2707]) // Chennai
  const [mapKey, setMapKey] = useState(0)

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng as [number, number])
      },
    })
    return null
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <MapPin className="w-6 h-6 text-green-500" />
        <h2 className="text-2xl font-bold text-gray-900">Nearby Donations</h2>
      </div>

      <div className="h-96 w-full rounded-lg overflow-hidden shadow-md">
        <MapContainer
          key={mapKey}
          center={position}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {mockDonations.map((donation) => (
            <Marker 
              key={donation.id} 
              position={[donation.location.lat, donation.location.lng]}
            >
              <Popup>
                <div className="min-w-64">
                  <h3 className="font-bold text-lg mb-2">{donation.title}</h3>
                  <p className="text-sm text-gray-700 mb-3">{donation.description}</p>
                  <div className="text-xs text-gray-500 mb-2">
                    {donation.location.address}
                  </div>
                  <div className="text-sm font-medium text-green-700">
                    {donation.quantity} kg • {donation.status}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          <LocationMarker />
        </MapContainer>
      </div>

      <div className="mt-4 flex space-x-2">
        <button
          onClick={() => setMapKey(prev => prev + 1)}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
        >
          Refresh Map
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
          Filter by Status
        </button>
      </div>
    </div>
  )
}