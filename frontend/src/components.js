import React, { useState } from 'react';

// Mock data for phones
const mockPhones = [
  {
    id: 1,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    image: "https://images.unsplash.com/photo-1518117946207-d26b51185902?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lfGVufDB8fHx3aGl0ZXwxNzUzNzIwMTg2fDA&ixlib=rb-4.1.0&q=85",
    specs: {
      display: "6.9-inch QHD+ Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Elite",
      camera: "200MP + 50MP + 50MP + 10MP",
      ram: "12GB",
      storage: "1TB",
      battery: "5000mAh"
    },
    price: "$1,299",
    rating: 4.8
  },
  {
    id: 2,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxpUGhvbmV8ZW58MHx8fHdoaXRlfDE3NTM3OTk0MjF8MA&ixlib=rb-4.1.0&q=85",
    specs: {
      display: "6.9-inch Super Retina XDR",
      processor: "Apple A18 Pro",
      camera: "48MP + 48MP + 12MP",
      ram: "8GB",
      storage: "1TB",
      battery: "4422mAh"
    },
    price: "$1,199",
    rating: 4.7
  },
  {
    id: 3,
    name: "Google Pixel 9 Pro XL",
    brand: "Google",
    image: "https://images.unsplash.com/photo-1605188378873-3ddf764e6fff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxzbWFydHBob25lfGVufDB8fHx3aGl0ZXwxNzUzNzIwMTg2fDA&ixlib=rb-4.1.0&q=85",
    specs: {
      display: "6.8-inch LTPO OLED",
      processor: "Google Tensor G4",
      camera: "50MP + 48MP + 48MP",
      ram: "16GB",
      storage: "512GB",
      battery: "5060mAh"
    },
    price: "$999",
    rating: 4.6
  },
  {
    id: 4,
    name: "Samsung Galaxy Z Fold 7",
    brand: "Samsung",
    image: "https://images.unsplash.com/photo-1650580809796-39361e4d77f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxzbWFydHBob25lfGVufDB8fHx3aGl0ZXwxNzUzNzIwMTg2fDA&ixlib=rb-4.1.0&q=85",
    specs: {
      display: "8.0-inch AMOLED Foldable",
      processor: "Snapdragon 8 Elite",
      camera: "200MP + 12MP + 10MP",
      ram: "16GB",
      storage: "1TB",
      battery: "4400mAh"
    },
    price: "$1,999",
    rating: 4.5
  },
  {
    id: 5,
    name: "OnePlus 13 Pro",
    brand: "OnePlus",
    image: "https://images.unsplash.com/photo-1554672408-17407e0322ce?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxzbWFydHBob25lfGVufDB8fHx3aGl0ZXwxNzUzNzIwMTg2fDA&ixlib=rb-4.1.0&q=85",
    specs: {
      display: "6.82-inch LTPO AMOLED",
      processor: "Snapdragon 8 Elite",
      camera: "50MP + 50MP + 64MP",
      ram: "16GB",
      storage: "512GB",
      battery: "6000mAh"
    },
    price: "$899",
    rating: 4.4
  },
  {
    id: 6,
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    image: "https://images.pexels.com/photos/914912/pexels-photo-914912.jpeg",
    specs: {
      display: "6.73-inch LTPO AMOLED",
      processor: "Snapdragon 8 Elite",
      camera: "50MP + 50MP + 50MP + 50MP",
      ram: "16GB",
      storage: "1TB",
      battery: "5300mAh"
    },
    price: "$1,099",
    rating: 4.3
  }
];

const mockNews = [
  {
    id: 1,
    title: "Samsung Galaxy A36 review: Premium features at budget price",
    image: "https://images.pexels.com/photos/8533749/pexels-photo-8533749.jpeg",
    time: "4 hours ago",
    category: "Review",
    excerpt: "Samsung's latest mid-range offering brings flagship features to an affordable package."
  },
  {
    id: 2,
    title: "vivo X Fold5 spotted with Snapdragon 8 Elite and 6,000mAh battery",
    image: "https://images.unsplash.com/photo-1537589376225-5405c60a5bd8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxpUGhvbmV8ZW58MHx8fHdoaXRlfDE3NTM3OTk0MjF8MA&ixlib=rb-4.1.0&q=85",
    time: "5 hours ago",
    category: "News",
    excerpt: "Latest leaks reveal impressive specifications for vivo's upcoming foldable smartphone."
  },
  {
    id: 3,
    title: "Apple iPhone 17 Pro spotted in the wild with new camera design",
    image: "https://images.unsplash.com/photo-1542545073-8768795964d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxpUGhvbmV8ZW58MHx8fHdoaXRlfDE3NTM3OTk0MjF8MA&ixlib=rb-4.1.0&q=85",
    time: "21 hours ago",
    category: "Leak",
    excerpt: "First real-world images show significant camera module redesign for next iPhone."
  },
  {
    id: 4,
    title: "Samsung Galaxy Watch8 and Galaxy Watch8 Classic review",
    image: "https://images.pexels.com/photos/7663192/pexels-photo-7663192.jpeg",
    time: "1 day ago",
    category: "Review",
    excerpt: "Samsung's latest smartwatches bring improved health monitoring and battery life."
  }
];

const brands = [
  { name: "SAMSUNG", count: 2847 },
  { name: "APPLE", count: 1523 },
  { name: "XIAOMI", count: 1234 },
  { name: "GOOGLE", count: 892 },
  { name: "HUAWEI", count: 1456 },
  { name: "HONOR", count: 987 },
  { name: "NOKIA", count: 756 },
  { name: "SONY", count: 645 },
  { name: "LG", count: 534 },
  { name: "HTC", count: 423 },
  { name: "MOTOROLA", count: 678 },
  { name: "LENOVO", count: 345 },
  { name: "ONEPLUS", count: 234 },
  { name: "REALME", count: 567 },
  { name: "OPPO", count: 789 },
  { name: "VIVO", count: 654 },
  { name: "NOTHING", count: 123 },
  { name: "MICROMAX", count: 98 },
  { name: "SHARP", count: 87 },
  { name: "ITEL", count: 76 }
];

// Header Component
export const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <header className="bg-gray-700 text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Logo and Menu */}
          <div className="flex items-center space-x-4">
            <button className="p-2">
              <div className="w-6 h-6 flex flex-col justify-between">
                <div className="w-full h-0.5 bg-white"></div>
                <div className="w-full h-0.5 bg-white"></div>
                <div className="w-full h-0.5 bg-white"></div>
              </div>
            </button>
            <div className="text-2xl font-bold">
              <span className="text-white">GADGET</span>
              <span style={{color: '#0077b6'}}>GEEK</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 bg-gray-600 border border-gray-500 rounded text-white placeholder-gray-300 focus:outline-none focus:border-gray-400"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-300 hover:text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </button>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
            </button>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
              </svg>
            </button>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.887 2.747.097.118.112.222.083.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.informativen-.146l-.637 2.433c-.230.889-.85 2.002-1.265 2.68.951.293 1.961.455 3.014.455C18.624 24.013 24.001 18.624 24.001 11.987 24.001 5.367 18.624.001 12.017.001z"/>
              </svg>
            </button>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </button>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h18v18H3V3zm16 16V5H5v14h14zM11 7h2v2h-2V7zm0 4h2v6h-2v-6z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Sidebar Component
export const Sidebar = ({ selectedBrand, onBrandSelect }) => {
  return (
    <div className="w-64 bg-gray-100 min-h-screen p-4">
      {/* Phone Finder Section */}
      <div className="bg-gray-200 p-4 rounded-lg mb-6">
        <div className="flex items-center mb-4">
          <svg className="w-5 h-5 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <h3 className="font-semibold text-gray-700">PHONE FINDER</h3>
        </div>
        
        {/* Brands Grid */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          {brands.map((brand, index) => (
            <button
              key={index}
              onClick={() => onBrandSelect(brand.name)}
              className={`p-2 text-center hover:bg-gray-300 rounded transition-colors ${
                selectedBrand === brand.name ? 'bg-blue-200' : 'bg-white'
              }`}
            >
              <div className="font-medium">{brand.name}</div>
              <div className="text-gray-500">{brand.count}</div>
            </button>
          ))}
        </div>

        {/* All Brands Button */}
        <div className="mt-4 flex justify-between">
          <button className="flex items-center text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            ALL BRANDS
          </button>
          <button className="flex items-center text-gray-600 hover:text-gray-800">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            RUMOR MILL
          </button>
        </div>
      </div>

      {/* Latest Devices */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-4">LATEST DEVICES</h3>
        <div className="space-y-3">
          {mockPhones.slice(0, 3).map((phone) => (
            <div key={phone.id} className="flex items-center space-x-3 p-2 hover:bg-gray-200 rounded cursor-pointer">
              <img src={phone.image} alt={phone.name} className="w-12 h-12 object-cover rounded" />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">{phone.name}</div>
                <div className="text-xs text-gray-600">{phone.specs.display}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top 10 by Daily Interest */}
      <div>
        <h3 className="font-semibold text-gray-700 mb-4">TOP 10 BY DAILY INTEREST</h3>
        <div className="bg-white rounded">
          <table className="w-full text-xs">
            <thead className="bg-green-500 text-white">
              <tr>
                <th className="p-2 text-left">Device</th>
                <th className="p-2 text-right">Daily hits</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2">1. Samsung Galaxy A56</td>
                <td className="p-2 text-right">28,295</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">2. Samsung Galaxy S25 Ultra</td>
                <td className="p-2 text-right">21,614</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">3. iPhone 16 Pro Max</td>
                <td className="p-2 text-right">19,822</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">4. Google Pixel 9 Pro XL</td>
                <td className="p-2 text-right">17,456</td>
              </tr>
              <tr>
                <td className="p-2">5. OnePlus 13 Pro</td>
                <td className="p-2 text-right">15,233</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Phone Card Component
export const PhoneCard = ({ phone, onClick }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onClick(phone)}
    >
      <div className="aspect-w-16 aspect-h-12 bg-gray-100">
        <img 
          src={phone.image} 
          alt={phone.name} 
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2">{phone.name}</h3>
        <div className="space-y-1 text-sm text-gray-600 mb-3">
          <div>{phone.specs.display}</div>
          <div>{phone.specs.processor}</div>
          <div>{phone.specs.camera}</div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-green-600">{phone.price}</span>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-sm text-gray-600">{phone.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// News Card Component
export const NewsCard = ({ news }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="aspect-w-16 aspect-h-9 bg-gray-100">
        <img 
          src={news.image} 
          alt={news.title} 
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            news.category === 'Review' ? 'bg-red-100 text-red-800' :
            news.category === 'News' ? 'bg-blue-100 text-blue-800' :
            'bg-orange-100 text-orange-800'
          }`}>
            {news.category}
          </span>
          <span className="text-xs text-gray-500">{news.time}</span>
        </div>
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{news.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{news.excerpt}</p>
      </div>
    </div>
  );
};

// Main Content Component
export const MainContent = ({ selectedBrand, onPhoneClick }) => {
  const filteredPhones = selectedBrand 
    ? mockPhones.filter(phone => phone.brand.toUpperCase() === selectedBrand)
    : mockPhones;

  return (
    <div className="flex-1 p-6 bg-gray-50">
      {/* Featured Banner */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-4">Samsung Galaxy A36</h1>
            <p className="text-xl mb-6">Premium features meet affordable pricing in Samsung's latest mid-range masterpiece</p>
            <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold transition-colors">
              READ OUR REVIEW
            </button>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
            <img 
              src={mockPhones[0].image} 
              alt="Samsung Galaxy A36" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Latest News Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Latest News & Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </div>

      {/* Phone Listings */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedBrand ? `${selectedBrand} Phones` : 'Latest Devices'}
          </h2>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
              Grid View
            </button>
            <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors">
              List View
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPhones.map((phone) => (
            <PhoneCard key={phone.id} phone={phone} onClick={onPhoneClick} />
          ))}
        </div>
      </div>

      {/* In Stores Now Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">In Stores Now</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {mockPhones.slice(0, 6).map((phone) => (
            <div key={phone.id} className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <img 
                src={phone.image} 
                alt={phone.name} 
                className="w-full h-24 object-cover rounded mb-2"
              />
              <div className="text-sm font-medium text-gray-800 mb-1">{phone.brand}</div>
              <div className="text-xs text-gray-600">{phone.name.split(' ').slice(-2).join(' ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Phone Detail Modal Component
export const PhoneDetailModal = ({ phone, isOpen, onClose }) => {
  if (!isOpen || !phone) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-3xl font-bold text-gray-800">{phone.name}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Phone Image */}
            <div>
              <img 
                src={phone.image} 
                alt={phone.name} 
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Specifications</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">Display</div>
                  <div className="text-gray-600">{phone.specs.display}</div>
                </div>
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">Processor</div>
                  <div className="text-gray-600">{phone.specs.processor}</div>
                </div>
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">Camera</div>
                  <div className="text-gray-600">{phone.specs.camera}</div>
                </div>
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">RAM</div>
                  <div className="text-gray-600">{phone.specs.ram}</div>
                </div>
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">Storage</div>
                  <div className="text-gray-600">{phone.specs.storage}</div>
                </div>
                <div className="border-b pb-2">
                  <div className="font-medium text-gray-700">Battery</div>
                  <div className="text-gray-600">{phone.specs.battery}</div>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <span className="text-2xl font-bold text-green-600">{phone.price}</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1 text-xl">★</span>
                    <span className="text-lg text-gray-600">{phone.rating}/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-8">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Compare
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Add to Favorites
            </button>
            <button className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};