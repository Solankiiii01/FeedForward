import { NavLink } from 'react-router-dom';
import { UtensilsCrossed, Map, TrendingUp, HeartHandshake, Package } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-surface-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="FeedForward Logo" className="h-10 w-10 object-contain rounded-full border border-primary-100" />
            <span className="font-bold text-xl tracking-tight">FEED<span className="text-primary-600">FORWARD</span></span>
          </div>
          
          <div className="flex items-center space-x-8">
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => 
                `flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-surface-50'}`
              }
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Donate</span>
            </NavLink>
            <NavLink 
              to="/volunteer" 
              className={({ isActive }) => 
                `flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-surface-50'}`
              }
            >
              <Package className="h-4 w-4" />
              <span>Deliveries</span>
            </NavLink>
            <NavLink 
              to="/receiver" 
              className={({ isActive }) => 
                `flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-surface-50'}`
              }
            >
              <HeartHandshake className="h-4 w-4" />
              <span>Requests</span>
            </NavLink>
            <NavLink 
              to="/map" 
              className={({ isActive }) => 
                `flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-surface-50'}`
              }
            >
              <Map className="h-4 w-4" />
              <span>Claim Map</span>
            </NavLink>
            <NavLink 
              to="/impact" 
              className={({ isActive }) => 
                `flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:text-primary-600 hover:bg-surface-50'}`
              }
            >
              <TrendingUp className="h-4 w-4" />
              <span>Impact</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
