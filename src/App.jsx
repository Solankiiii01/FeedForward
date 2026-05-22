import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MapClaim from './pages/MapClaim';
import Impact from './pages/Impact';
import Volunteer from './pages/Volunteer';
import Receiver from './pages/Receiver';
import { GlobalProvider } from './lib/GlobalContext';

function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="volunteer" element={<Volunteer />} />
            <Route path="receiver" element={<Receiver />} />
            <Route path="map" element={<MapClaim />} />
            <Route path="impact" element={<Impact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  );
}

export default App;
