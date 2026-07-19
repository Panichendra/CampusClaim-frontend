import React, { useEffect, useState } from 'react';
import { Search, MapPin, Tag, Clock, PackageOpen, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api, { BASE_URL } from '../api/axios';
import { useDarkMode } from '../context/DarkModeContext';

// 1. Categories list based on your backend Item.js model
const categories = ['all', 'electronics', 'accessories', 'bags', 'clothing', 'documents', 'other'];
const itemStatuses = ['all', 'lost', 'found'];

const BrowseItems = () => {
  const [items, setItems] = useState([]); // array to store all the items
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all'); // 2. New State for category filter
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [loading, setLoading] = useState(true); // to toogle it between loading state
  const { isDark } = useDarkMode(); // to toggle between dark and light modes

  useEffect(() => {
    const fetchItems = async () => { //browse items should always have new list of items so useEffect hook can be used which tried to get the items from db for rerender
      try {
        const res = await api.get('/items'); // getting all the items from the database
        setItems(res.data);
      } catch (err) {
        console.error("Error fetching items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // the dropdown list should be closed when mouse is cilcked outside (used in filter option in search bar)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showFilterDropdown && !event.target.closest('.filter-dropdown-container')) {
        setShowFilterDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFilterDropdown]);

  // 3. UPDATED SEARCH & FILTER LOGIC: Combined Derived State
  const filteredItems = items.filter((item) => {
    const searchLower = searchTerm.toLowerCase();
    
    // Check Search Match
    const matchesSearch = (
      (item.itemName?.toLowerCase() || '').includes(searchLower) ||
      (item.location?.toLowerCase() || '').includes(searchLower) ||
      (item.description?.toLowerCase() || '').includes(searchLower)
    );

    // Check Category Match
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

    // Check Item Status Match
    const matchesStatus = selectedStatus === 'all' || item.itemStatus === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus; // returing all the filtered items
  });

  return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="min-h-screen transition-colors duration-200">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">Community Feed</h1>
            <p className="text-gray-500 font-medium">Browse all lost and found reports at SASTRA</p>
          </div>
          
          {/* Active Search Bar */}
          <div className="filter-dropdown-container flex text-black items-center gap-3 bg-gradient-to-r from-white via-blue-50 to-blue-100 dark:bg-gray-800 p-2.5 rounded-2xl border border-blue-200 dark:border-gray-700 shadow-sm w-full md:w-96 transition-all focus-within:ring-2 focus-within:ring-blue-500/20 relative">
            <Search className="ml-2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, place..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-sm font-medium"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="text-gray-400 hover:text-gray-600 transition-colors mr-1"
              >
                <X size={18} />
              </button>
            )}
            <button 
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-all active:scale-95"
            >
              <Filter size={18} />
            </button>

            {/* Filter Dropdown */}
            {showFilterDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 border border-blue-200 dark:border-gray-700 rounded-xl shadow-lg p-3 z-10 w-56">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase">Filter by Category</p>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedCategory === cat 
                          ? 'bg-blue-600 text-white' 
                          : 'hover:bg-blue-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>

                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mt-4 mb-2 uppercase">Filter by Status</p>
                <div className="space-y-1">
                  {itemStatuses.map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setSelectedStatus(status);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedStatus === status
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-blue-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4. Category Filter Chips UI */}
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all border ${
                selectedCategory === cat 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'bg-gray-800 dark:bg-gray-800 text-white border-gray-700 dark:border-gray-700 hover:border-blue-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 5. Status Filter Chips UI */}
        <div className="flex flex-wrap gap-2 mb-12">
          {itemStatuses.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all border ${
                selectedStatus === status
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-gray-800 dark:bg-gray-800 text-white border-gray-700 dark:border-gray-700 hover:border-blue-500'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Dynamic Gallery */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 rounded-3xl bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-24 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:bg-gray-800 rounded-3xl border-2 border-dashed border-blue-200 dark:border-gray-700 transition-all">
            <PackageOpen className="mx-auto mb-4 text-gray-300" size={64} />
            <p className="text-gray-500 font-bold text-xl">
              {searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all' ? `No results found` : "No items reported yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Link
                key={item._id}
                to={`/items/${item._id}`}
                className="no-underline"
              >
                <div 
                  className={`group rounded-3xl border overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer ${isDark ? 'bg-gray-800 border-gray-700 shadow-blue-900/10' : 'bg-gradient-to-br from-white via-blue-50 to-blue-100 border-blue-200 shadow-sm shadow-blue-200/50'}`}
                >
                <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  {item.images && item.images.length > 0 ? (
                    <img 
                      src={item.images[0].startsWith('http') ? item.images[0] : `${BASE_URL}${item.images[0]}`}
                      alt={item.itemName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700">
                      <PackageOpen className="text-gray-500 dark:text-gray-400" size={48} />
                    </div>
                  )}
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${item.itemStatus === 'lost' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                    {item.itemStatus}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex justify-end items-start mb-6">
                    <span className="text-gray-400 text-xs font-bold flex items-center gap-1.5">
                      <Clock size={14} /> {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors truncate">{item.itemName}</h3>
                  <p className="text-gray-500 text-sm mb-8 line-clamp-2 font-medium leading-relaxed">{item.description}</p>
                  
                  <div className="space-y-3 pt-6 border-t border-gray-50 dark:border-gray-700/50">
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <MapPin size={16} className="text-blue-600" />
                      <span className="truncate">{item.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <Tag size={16} className="text-blue-600" />
                      <span className="capitalize">{item.category}</span>
                    </div>
                  </div>
                </div>
              </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BrowseItems;