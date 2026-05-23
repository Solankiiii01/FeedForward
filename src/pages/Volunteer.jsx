import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, PackageOpen, CheckCircle, Navigation, Award, CheckCircle2, Map, Phone, Clock, AlertTriangle } from 'lucide-react';
import { useGlobalContext } from '../lib/GlobalContext';

export default function Volunteer() {
  const navigate = useNavigate();
  const { deliveries, volunteerStats, acceptDelivery, completeDelivery } = useGlobalContext();
  const [confirmingComplete, setConfirmingComplete] = useState(null);

  // Opens Google Maps with directions from pickup to dropoff
  const handleNavigate = (delivery) => {
    const pickup = encodeURIComponent(delivery.pickup);
    const dropoff = encodeURIComponent(delivery.dropoff);
    
    // If we have lat/lng coordinates, use those for more accurate navigation
    if (delivery.location) {
      const origin = `${delivery.location.lat},${delivery.location.lng}`;
      const destination = encodeURIComponent(delivery.dropoff);
      window.open(
        `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`,
        '_blank'
      );
    } else {
      window.open(
        `https://www.google.com/maps/dir/?api=1&origin=${pickup}&destination=${dropoff}&travelmode=driving`,
        '_blank'
      );
    }
  };

  // Navigate to the Claim Map page to see delivery on map
  const handleViewOnMap = () => {
    navigate('/map');
  };

  // Confirm before marking complete (real-world safety)
  const handleCompleteClick = (deliveryId) => {
    if (confirmingComplete === deliveryId) {
      completeDelivery(deliveryId);
      setConfirmingComplete(null);
    } else {
      setConfirmingComplete(deliveryId);
      // Auto-reset confirmation after 5 seconds
      setTimeout(() => setConfirmingComplete(null), 5000);
    }
  };

  const pendingDeliveries = deliveries.filter(d => d.status === 'pending');
  const acceptedDeliveries = deliveries.filter(d => d.status === 'accepted');

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Volunteer Deliveries</h1>
        <p className="text-gray-500">Pick up surplus food, deliver it to those in need, and earn appreciation credits.</p>
      </div>

      {volunteerStats.completedDeliveries >= 5 && (
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white rounded-xl p-4 shadow-lg mb-8 flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-full">
            <Award className="h-8 w-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">🏆 Government Certificate of Service Unlocked!</h2>
            <p className="text-yellow-50">Thank you for your outstanding dedication. Your official certificate is available for download.</p>
          </div>
          <button className="ml-auto bg-white text-yellow-600 px-4 py-2 rounded-lg font-bold hover:bg-yellow-50 transition-colors">
            Download
          </button>
        </div>
      )}

      {/* Volunteer Profile / Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-surface-200 p-6 flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center border-4 border-primary-50">
            <Award className="h-8 w-8 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Your Impact Profile</h2>
            <p className="text-gray-500">Keep up the great work rescuing food!</p>
          </div>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none bg-green-50 px-6 py-4 rounded-xl border border-green-100 text-center">
            <p className="text-sm text-green-800 font-medium mb-1">Completed</p>
            <p className="text-3xl font-bold text-green-900">{volunteerStats.completedDeliveries}</p>
          </div>
          <div className="flex-1 md:flex-none bg-yellow-50 px-6 py-4 rounded-xl border border-yellow-100 text-center">
            <p className="text-sm text-yellow-800 font-medium mb-1">Credits Earned</p>
            <p className="text-3xl font-bold text-yellow-900">{volunteerStats.credits}</p>
          </div>
          <div className="flex-1 md:flex-none bg-green-50 px-6 py-4 rounded-xl border border-green-100 text-center">
            <p className="text-sm text-green-800 font-medium mb-1">Earnings (Tips)</p>
            <p className="text-3xl font-bold text-green-900">₹{volunteerStats.earnings}</p>
          </div>
        </div>
      </div>

      {/* Active Deliveries (Accepted) - Show first since they need attention */}
      {acceptedDeliveries.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Your Active Deliveries
            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">{acceptedDeliveries.length}</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {acceptedDeliveries.map(delivery => (
              <div key={delivery.id} className="bg-white rounded-xl shadow-md border-2 border-green-200 p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{delivery.restaurant}</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {delivery.distance} away
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200 flex items-center gap-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    In Progress
                  </span>
                </div>

                <div className="space-y-4 flex-1 mb-6">
                  <div className="flex gap-3 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <PackageOpen className="h-5 w-5 text-gray-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-gray-700 block mb-1">Items to transport:</span>
                      <span className="text-gray-900 leading-relaxed">{delivery.items}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 text-sm px-1">
                    <MapPin className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    <div className="flex flex-col space-y-2 flex-1">
                      <div className="bg-green-50 p-2 rounded-md border border-green-100">
                        <span className="font-medium text-green-800 block text-xs uppercase tracking-wide">📍 Pickup</span>
                        <span className="text-gray-900">{delivery.pickup}</span>
                      </div>
                      <div className="bg-blue-50 p-2 rounded-md border border-blue-100">
                        <span className="font-medium text-blue-800 block text-xs uppercase tracking-wide">🏠 Dropoff</span>
                        <span className="text-gray-900">{delivery.dropoff}</span>
                      </div>
                    </div>
                  </div>

                  {delivery.tipAmount > 0 && (
                    <div className="bg-yellow-50 p-2 rounded-lg border border-yellow-100 text-sm text-yellow-800 text-center font-medium">
                      💰 Tip included: ₹{delivery.tipAmount}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleNavigate(delivery)}
                      className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg flex justify-center items-center gap-2 transition-colors shadow-sm text-sm"
                    >
                      <Navigation className="h-4 w-4" /> Open in Maps
                    </button>
                    <button 
                      onClick={handleViewOnMap}
                      className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 rounded-lg flex justify-center items-center gap-2 transition-colors shadow-sm text-sm"
                    >
                      <Map className="h-4 w-4" /> View on Map
                    </button>
                  </div>
                  <button 
                    onClick={() => handleCompleteClick(delivery.id)}
                    className={`w-full font-medium py-3 rounded-lg flex justify-center items-center gap-2 transition-colors shadow-sm text-sm ${
                      confirmingComplete === delivery.id
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-green-600 hover:bg-green-500 text-white'
                    }`}
                  >
                    {confirmingComplete === delivery.id ? (
                      <><AlertTriangle className="h-4 w-4" /> Tap Again to Confirm Delivery</>
                    ) : (
                      <><CheckCircle2 className="h-4 w-4" /> Mark as Delivered</>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Pending Deliveries */}
      <h2 className="text-xl font-semibold mb-4 border-b pb-2 flex items-center gap-2">
        Available Delivery Tasks
        {pendingDeliveries.length > 0 && (
          <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-bold">{pendingDeliveries.length} New</span>
        )}
      </h2>

      {pendingDeliveries.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center text-gray-500 shadow-sm">
          {acceptedDeliveries.length > 0 
            ? 'No new deliveries available. Focus on completing your active ones!' 
            : "You're all caught up! There are no pending deliveries at the moment."}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {pendingDeliveries.map(delivery => (
            <div key={delivery.id} className="bg-white rounded-xl shadow-sm border border-surface-200 p-6 flex flex-col h-full hover:border-primary-300 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{delivery.restaurant}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {delivery.distance} away
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-200">
                  Pending
                </span>
              </div>

              <div className="space-y-4 flex-1 mb-6">
                <div className="flex gap-3 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <PackageOpen className="h-5 w-5 text-gray-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-700 block mb-1">Items to transport:</span>
                    <span className="text-gray-900 leading-relaxed">{delivery.items}</span>
                  </div>
                </div>

                <div className="flex gap-3 text-sm px-1">
                  <MapPin className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div className="flex flex-col space-y-2">
                    <p className="text-gray-700"><span className="font-medium text-gray-900 block">Pickup:</span> {delivery.pickup}</p>
                    <p className="text-gray-700"><span className="font-medium text-gray-900 block">Dropoff:</span> {delivery.dropoff}</p>
                  </div>
                </div>

                {delivery.tipAmount > 0 && (
                  <div className="bg-yellow-50 p-2 rounded-lg border border-yellow-100 text-sm text-yellow-800 text-center font-medium">
                    💰 Tip: ₹{delivery.tipAmount}
                  </div>
                )}
              </div>

              <button 
                onClick={() => acceptDelivery(delivery.id)}
                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-medium py-3 rounded-lg flex justify-center items-center gap-2 transition-colors shadow-sm"
              >
                <CheckCircle className="h-5 w-5" /> Accept Delivery
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
