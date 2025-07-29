import React, { useState } from 'react';
import './App.css';
import { 
  Header, 
  Sidebar, 
  MainContent, 
  PhoneDetailModal 
} from './components';

function App() {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBrandSelect = (brand) => {
    setSelectedBrand(selectedBrand === brand ? '' : brand);
  };

  const handlePhoneClick = (phone) => {
    setSelectedPhone(phone);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPhone(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar 
          selectedBrand={selectedBrand}
          onBrandSelect={handleBrandSelect}
        />
        
        <MainContent 
          selectedBrand={selectedBrand}
          onPhoneClick={handlePhoneClick}
        />
      </div>

      <PhoneDetailModal 
        phone={selectedPhone}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;