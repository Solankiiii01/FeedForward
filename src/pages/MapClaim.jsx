import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Clock, Navigation2, Package, Gift } from 'lucide-react';
import { useGlobalContext } from '../lib/GlobalContext';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;

const donationIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const deliveryIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function MapClaim() {
  const { donations, deliveries } = useGlobalContext();
  const [activeItem, setActiveItem] = useState(null);

  // Default center if no items (e.g. New York or India based on default)
  const defaultCenter = donations.length > 0 && donations[0].location 
    ? [donations[0].location.lat, donations[0].location.lng] 
    : [28.6139, 77.2090]; // Delhi as default fallback if empty

  return (
    <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
      {/* Live Feed List */}
      <div className="bg-white rounded-xl shadow-sm border border-surface-100 overflow-y-auto flex flex-col h-[400px] lg:h-full lg:col-span-1">
        <div className="p-4 border-b border-surface-100 sticky top-0 bg-white z-10">
          <h2 className="text-lg font-bold">Live Tracking</h2>
          <p className="text-sm text-gray-500">Active donations & deliveries</p>
        </div>
        
        <div className="p-4 space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Available Donations</h3>
          {donations.length === 0 && <p className="text-sm text-gray-500 italic">No active donations.</p>}
          {donations.map(item => (
            <div 
              key={`donation-${item.id}`}
              onClick={() => setActiveItem(item.id)}
              className={`p-3 rounded-xl border cursor-pointer transition-all ${activeItem === item.id ? 'border-green-500 bg-green-50' : 'border-surface-100 hover:border-gray-200 hover:shadow-sm'}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Gift className="h-4 w-4 text-green-600" />
                <h4 className="font-semibold text-gray-900 text-sm">{item.org}</h4>
              </div>
              <p className="text-xs text-gray-500">{item.items.length} item(s) listed</p>
            </div>
          ))}

          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6">Deliveries In Transit</h3>
          {deliveries.length === 0 && <p className="text-sm text-gray-500 italic">No active deliveries.</p>}
          {deliveries.map(delivery => (
            <div 
              key={`delivery-${delivery.id}`}
              onClick={() => setActiveItem(delivery.id)}
              className={`p-3 rounded-xl border cursor-pointer transition-all ${activeItem === delivery.id ? 'border-blue-500 bg-blue-50' : 'border-surface-100 hover:border-gray-200 hover:shadow-sm'}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Package className="h-4 w-4 text-blue-600" />
                <h4 className="font-semibold text-gray-900 text-sm">{delivery.restaurant}</h4>
              </div>
              <p className="text-xs text-gray-500">Status: {delivery.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Map View */}
      <div className="lg:col-span-3 rounded-xl overflow-hidden border border-surface-100 shadow-sm relative h-[400px] lg:h-full z-0">
        <MapContainer center={defaultCenter} zoom={12} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Plot Donations */}
          {donations.filter(d => d.location).map(item => (
            <Marker 
              key={item.id} 
              position={[item.location.lat, item.location.lng]}
              icon={donationIcon}
            >
              <Popup>
                <div className="font-sans">
                  <h3 className="font-bold text-base mb-1">{item.org}</h3>
                  <p className="text-sm text-gray-600 mb-2">Donation Available</p>
                  <p className="text-xs text-gray-500">{item.items.length} food items listed.</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Plot Deliveries (Simulating they are near the donor) */}
          {deliveries.filter(d => d.location).map(item => {
            // Slight offset to simulate delivery person location near the original donor
            const deliveryLat = item.location.lat + (item.status === 'accepted' ? 0.005 : 0.001);
            const deliveryLng = item.location.lng + (item.status === 'accepted' ? 0.005 : 0.001);

            return (
              <div key={item.id}>
                <Marker 
                  position={[deliveryLat, deliveryLng]}
                  icon={deliveryIcon}
                >
                  <Popup>
                    <div className="font-sans">
                      <h3 className="font-bold text-base mb-1">Delivery #{item.id.toString().slice(-4)}</h3>
                      <p className="text-sm text-gray-600 mb-2">From: {item.restaurant}</p>
                      <button className="flex items-center gap-1 text-sm text-blue-600 font-medium">
                        <Navigation2 className="h-4 w-4" /> En Route
                      </button>
                    </div>
                  </Popup>
                </Marker>

                {/* Draw line from donor to delivery person if accepted */}
                {item.status === 'accepted' && (
                  <Polyline 
                    positions={[
                      [item.location.lat, item.location.lng],
                      [deliveryLat, deliveryLng]
                    ]}
                    color="#3b82f6"
                    dashArray="5, 10"
                    weight={3}
                  />
                )}
              </div>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
