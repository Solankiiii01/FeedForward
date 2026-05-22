import { useState } from 'react';
import { Camera, Clock, CheckCircle2, MapPin, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { useGlobalContext } from '../lib/GlobalContext';

export default function Dashboard() {
  const { addDonation } = useGlobalContext();
  const [donorOrg, setDonorOrg] = useState('');
  const [items, setItems] = useState([
    { id: Date.now(), title: '', quantity: '', expiryValue: 4, expiryUnit: 'hours', type: 'Prepared', photoUrl: null }
  ]);
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [tipAmount, setTipAmount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const getLocation = () => {
    setLocationLoading(true);
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationLoading(false);
      },
      (error) => {
        setLocationError('Unable to retrieve location. Please allow permissions.');
        setLocationLoading(false);
      }
    );
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), title: '', quantity: '', expiryValue: 4, expiryUnit: 'hours', type: 'Prepared', photoUrl: null }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handlePhotoUpload = (id, e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateItem(id, 'photoUrl', url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalOrg = donorOrg.trim() === '' ? 'N/A' : donorOrg.trim();
    
    // Add to global state
    addDonation({
      org: finalOrg,
      location,
      tipAmount: tipAmount ? Number(tipAmount) : 0,
      items
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDonorOrg('');
      setTipAmount('');
      setItems([{ id: Date.now(), title: '', quantity: '', expiryValue: 4, expiryUnit: 'hours', type: 'Prepared', photoUrl: null }]);
      setLocation(null);
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Donate Surplus</h1>
        <p className="text-gray-500">List surplus food quickly and help your community.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-surface-100 space-y-8">
        {/* Donor Info */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">1. Donor Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Donor's Organization Name (Optional)</label>
              <input 
                type="text" 
                placeholder='e.g., "City Bakery" (Defaults to "N/A" if empty)'
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={donorOrg}
                onChange={(e) => setDonorOrg(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Optional Delivery Tip (₹)</label>
              <input 
                type="number" 
                min="0"
                placeholder='e.g., 50'
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={tipAmount}
                onChange={(e) => setTipAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button
              type="button"
              onClick={getLocation}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${location ? 'bg-green-50 border-green-200 text-green-700 font-medium' : 'bg-primary-50 hover:bg-primary-100 border-primary-200 text-primary-700 font-medium shadow-sm'}`}
            >
              <MapPin className={`h-5 w-5 ${location ? 'text-green-500' : 'text-primary-500'}`} />
              {locationLoading ? 'Requesting Permission...' : location ? 'Location Granted' : 'Grant Location Access'}
            </button>
            {location && (
              <span className="text-sm text-green-600 font-medium">✓ Location attached securely</span>
            )}
            {locationError && (
              <span className="text-sm text-red-500">{locationError}</span>
            )}
          </div>
        </section>

        {/* Items Info */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h2 className="text-xl font-semibold">2. Food Details</h2>
          </div>
          
          <div className="space-y-6">
            {items.map((item, index) => (
              <div key={item.id} className="p-5 border border-gray-100 rounded-xl bg-gray-50/50 relative shadow-sm">
                {items.length > 1 && (
                  <button 
                    type="button" 
                    onClick={() => removeItem(item.id)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full p-1 shadow-sm"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                )}
                <h3 className="font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <span className="bg-primary-100 text-primary-700 h-6 w-6 rounded-full flex items-center justify-center text-sm">{index + 1}</span>
                  Item Details
                </h3>
                
                <div className="grid gap-6">
                  {/* Photo Upload per Item */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Item Photo</label>
                    <input 
                      type="file"
                      id={`file-${item.id}`}
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(item.id, e)}
                    />
                    {item.photoUrl ? (
                      <div className="relative group rounded-xl overflow-hidden border-2 border-gray-200 w-full sm:w-64 h-48">
                        <img src={item.photoUrl} alt="Food Preview" className="w-full h-full object-cover" />
                        <label 
                          htmlFor={`file-${item.id}`}
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
                        >
                          <span className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-100">
                            <ImageIcon className="h-5 w-5" /> Change Photo
                          </span>
                        </label>
                      </div>
                    ) : (
                      <label 
                        htmlFor={`file-${item.id}`}
                        className="block w-full sm:w-64 h-48 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-primary-50 hover:border-primary-400 hover:text-primary-600 cursor-pointer transition-colors bg-white"
                      >
                        <Camera className="h-8 w-8 mb-2 text-gray-400 group-hover:text-primary-500" />
                        <span className="font-medium text-sm">Upload photo</span>
                      </label>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">What's available?</label>
                    <input 
                      type="text" 
                      placeholder='e.g., "10 trays of vegetarian pasta"'
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
                      required
                      value={item.title}
                      onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Quantity/Servings</label>
                      <input 
                        type="number" 
                        placeholder="e.g., 20"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all bg-white"
                        required
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expires in</label>
                      <div className="flex relative">
                        <div className="relative flex-1">
                          <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                          <input 
                            type="number" 
                            min="1"
                            value={item.expiryValue}
                            onChange={(e) => updateItem(item.id, 'expiryValue', e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-l-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all bg-white"
                            required
                          />
                        </div>
                        <select
                          value={item.expiryUnit}
                          onChange={(e) => updateItem(item.id, 'expiryUnit', e.target.value)}
                          className="px-3 py-2 border-y border-r border-gray-200 rounded-r-lg bg-gray-50 focus:ring-2 focus:ring-primary-500 outline-none"
                        >
                          <option value="hours">Hours</option>
                          <option value="days">Days</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Food Type</label>
                    <div className="flex flex-wrap gap-3">
                      {['Prepared', 'Raw Ingredients', 'Non-Perishable'].map(type => (
                        <label key={type} className="flex-1 min-w-[120px]">
                          <input 
                            type="radio" 
                            name={`foodType-${item.id}`} 
                            className="peer sr-only" 
                            checked={item.type === type}
                            onChange={() => updateItem(item.id, 'type', type)}
                          />
                          <div className="text-center px-4 py-2 border border-gray-200 rounded-lg cursor-pointer peer-checked:bg-primary-50 peer-checked:border-primary-500 peer-checked:text-primary-700 hover:bg-gray-50 transition-colors text-sm bg-white">
                            {type}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg"
            >
              <Plus className="h-5 w-5" /> Add Another Item
            </button>
          </div>
        </section>

        <button 
          type="submit"
          className="w-full bg-primary-600 hover:bg-primary-500 text-white font-semibold py-4 rounded-xl flex justify-center items-center gap-2 transition-colors text-lg shadow-sm mt-8"
        >
          {submitted ? (
            <><CheckCircle2 className="h-6 w-6" /> Listed Successfully!</>
          ) : (
            'List Food Donation Now'
          )}
        </button>
      </form>
    </div>
  );
}
