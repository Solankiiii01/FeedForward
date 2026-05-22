import { Heart, Clock, Utensils, MapPin, Image as ImageIcon } from 'lucide-react';
import { useGlobalContext } from '../lib/GlobalContext';

export default function Receiver() {
  const { donations, requestDelivery } = useGlobalContext();

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">NGO Dashboard</h1>
        <p className="text-gray-500">Find and claim available food donations near your shelter.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-primary-50 p-6 rounded-xl border border-primary-100">
          <Heart className="h-8 w-8 text-primary-500 mb-3" />
          <p className="text-sm text-primary-800 font-medium mb-1">Total Food Claimed</p>
          <p className="text-3xl font-bold text-primary-900">1,250 lbs</p>
        </div>
        <div className="bg-green-50 p-6 rounded-xl border border-green-100">
          <Utensils className="h-8 w-8 text-green-500 mb-3" />
          <p className="text-sm text-green-800 font-medium mb-1">Meals Provided</p>
          <p className="text-3xl font-bold text-green-900">1,040</p>
        </div>
        <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
          <Clock className="h-8 w-8 text-orange-500 mb-3" />
          <p className="text-sm text-orange-800 font-medium mb-1">Available Nearby</p>
          <p className="text-3xl font-bold text-orange-900">{donations.length}</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          Available Donations <span className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full font-bold">{donations.length} New</span>
        </h2>
        
        {donations.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border border-gray-200 text-center text-gray-500 shadow-sm">
            No donations available at the moment. Please check back later!
          </div>
        ) : (
          <div className="space-y-6">
            {donations.map(donation => (
              <div key={donation.id} className="bg-white p-6 rounded-xl border border-surface-200 shadow-sm flex flex-col md:flex-row gap-6">
                
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Donor: {donation.org}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin className="h-4 w-4" /> 
                        {donation.location ? `${donation.location.lat.toFixed(4)}, ${donation.location.lng.toFixed(4)}` : 'Location not provided'}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-700 border-b pb-1">Included Items:</h4>
                    {donation.items.map((item, idx) => (
                      <div key={item.id || idx} className="flex gap-4 items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                        {item.photoUrl ? (
                          <img src={item.photoUrl} alt={item.title} className="w-16 h-16 rounded-md object-cover border border-gray-200" />
                        ) : (
                          <div className="w-16 h-16 rounded-md bg-gray-200 flex items-center justify-center text-gray-400">
                            <ImageIcon className="h-6 w-6" />
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{item.title} <span className="text-gray-500 font-normal">({item.quantity})</span></p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs font-medium px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-600">{item.type}</span>
                            <span className="text-xs text-orange-600 font-medium flex items-center gap-1">
                              <Clock className="h-3 w-3" /> Expires in {item.expiryValue} {item.expiryUnit}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 md:w-48">
                  <button 
                    onClick={() => requestDelivery(donation)}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium px-4 py-3 rounded-lg transition-colors flex justify-center items-center gap-2"
                  >
                    Claim & Request Delivery
                  </button>
                  <p className="text-xs text-center text-gray-500 mt-2">A volunteer will be dispatched to pick this up.</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
