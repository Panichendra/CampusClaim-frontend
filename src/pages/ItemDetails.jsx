import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Tag, Clock, Phone, User, ArrowLeft, Package, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import api, { BASE_URL } from '../api/axios'; //
import { useDarkMode } from '../context/DarkModeContext'; //

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isDark } = useDarkMode();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${id}`); // Calls your backend GET /api/items/:id
        setItem(res.data);
      } catch (err) {
        console.error("Error fetching item details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="h-screen flex items-center justify-center transition-colors duration-200">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-bold animate-pulse">Fetching Item Details...</p>
      </div>
    </div>
  );

  if (!item) return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="h-screen flex items-center justify-center transition-colors duration-200">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Item not found</h2>
        <button onClick={() => navigate('/browse')} className="text-blue-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Back to Community Feed
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="min-h-screen transition-colors duration-200">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Navigation Header */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 mb-8 text-blue-600 font-bold hover:bg-blue-50 dark:hover:bg-blue-900/20 px-4 py-2 rounded-xl transition-all"
        >
          <ArrowLeft size={20} /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
          {/* Image Gallery Section */}
          <div className="space-y-6">
            <div className={`aspect-square rounded-[2rem] overflow-hidden border-4 transition-colors ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-white shadow-2xl'}`}>
              {item.images && item.images.length > 0 ? (
                <img 
                  src={item.images[activeImage].startsWith('http') ? item.images[activeImage] : `${BASE_URL}${item.images[activeImage]}`} 
                  alt={item.itemName} 
                  className="w-full h-full object-cover animate-in fade-in duration-500" 
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-300">
                  <Package size={80} />
                </div>
              )}
            </div>
            
            {/* Thumbnail Navigation */}
            {item.images && item.images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 px-1">
                {item.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-24 h-24 rounded-2xl overflow-hidden border-4 transition-all flex-shrink-0 ${
                      activeImage === idx ? 'border-blue-600 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img.startsWith('http') ? img : `${BASE_URL}${img}`} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Content Section */}
          <div className={`p-5 sm:p-10 rounded-3xl sm:rounded-[2.5rem] border ${isDark ? 'bg-gray-800 border-gray-700 shadow-blue-900/10' : 'bg-white border-gray-100 shadow-2xl shadow-blue-100/50'}`}>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg ${
                item.itemStatus === 'lost' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
              }`}>
                {item.itemStatus}
              </span>
              <div className="flex items-center gap-2 text-gray-400 font-bold text-sm">
                <Clock size={18} />
                <span>Posted {new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight break-words">{item.itemName}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10 font-medium">
              {item.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-gray-50 dark:border-gray-700/50">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl text-blue-600"><MapPin size={24} /></div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="font-bold text-lg">{item.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl text-indigo-600"><Tag size={24} /></div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Category</p>
                  <p className="font-bold text-lg capitalize">{item.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-2xl text-purple-600"><Calendar size={24} /></div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Date Reported</p>
                  <p className="font-bold text-lg">{new Date(item.dateLost).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl text-emerald-600"><User size={24} /></div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Posted By</p>
                  <p className="font-bold text-lg">{item.user?.name || 'SASTRA Student'}</p>
                </div>
              </div>
            </div>

            {/* Contact Action Bar */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:${item.contactPhone}`}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-black py-5 px-4 rounded-2xl transition-all flex items-center justify-center gap-3 active:scale-95 text-sm sm:text-base break-all"
              >
                <Phone size={24} />
                Contact: {item.contactPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;