import { createContext, useState, useContext } from 'react';

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [donations, setDonations] = useState([
    {
      id: 1,
      org: 'Fresh Mart',
      location: { lat: 40.7128, lng: -74.0060 },
      items: [
        {
          id: 101,
          title: 'Mixed produce box',
          quantity: '50 lbs',
          expiryValue: 5,
          expiryUnit: 'hours',
          type: 'Raw Ingredients',
          photoUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80'
        }
      ]
    }
  ]);
  
  const [deliveries, setDeliveries] = useState([
    {
      id: 201,
      donationId: 2,
      restaurant: 'City Bakery',
      pickup: '123 Main St',
      dropoff: 'Downtown Shelter',
      items: '50 bread rolls',
      distance: '1.2 km',
      status: 'pending'
    }
  ]);

  const [volunteerStats, setVolunteerStats] = useState({
    completedDeliveries: 0,
    credits: 0,
    earnings: 0
  });

  const addDonation = (donationData) => {
    setDonations(prev => [{ ...donationData, id: Date.now() }, ...prev]);
  };

  const requestDelivery = (donation) => {
    // Remove from donations
    setDonations(prev => prev.filter(d => d.id !== donation.id));
    
    // Add to deliveries
    const newDelivery = {
      id: Date.now(),
      donationId: donation.id,
      restaurant: donation.org,
      pickup: 'Donor Location',
      dropoff: 'Your Shelter',
      items: donation.items.map(i => i.title).join(', '),
      distance: '2.5 km', // mocked distance
      status: 'pending',
      tipAmount: donation.tipAmount || 0,
      location: donation.location
    };
    setDeliveries(prev => [newDelivery, ...prev]);
  };

  const acceptDelivery = (deliveryId) => {
    setDeliveries(prev => prev.map(d => 
      d.id === deliveryId ? { ...d, status: 'accepted' } : d
    ));
  };

  const completeDelivery = (deliveryId) => {
    const delivery = deliveries.find(d => d.id === deliveryId);
    const tip = delivery ? delivery.tipAmount : 0;
    
    setDeliveries(prev => prev.filter(d => d.id !== deliveryId));
    setVolunteerStats(prev => ({
      completedDeliveries: prev.completedDeliveries + 1,
      credits: prev.credits + 50,
      earnings: prev.earnings + tip
    }));
  };

  return (
    <GlobalContext.Provider value={{
      donations,
      deliveries,
      volunteerStats,
      addDonation,
      requestDelivery,
      acceptDelivery,
      completeDelivery
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
