import React, { useEffect, useState } from 'react';
import { Package, MapPin, Clock, CheckCircle, ExternalLink, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api, { BASE_URL } from '../api/axios'; //
import { useDarkMode } from '../context/DarkModeContext';

const Dashboard = () => {
  const [myItems, setMyItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const { isDark } = useDarkMode();

  const fetchMyItems = async () => {
    try {
      setLoading(true);
      const res = await api.get('/items/myitems');
      setMyItems(res.data);
    } catch (err) {
      console.error("Error fetching dashboard items:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFoundIt = async (itemId) => {
    try {
      setDeleting(itemId);
      await api.delete(`/items/${itemId}`);
      setMyItems((prev) =>
        prev.map((item) =>
          item._id === itemId ? { ...item, isResolved: true } : item
        )
      );
      window.dispatchEvent(new Event('profile-stats-updated'));
    } catch (err) {
      console.error("Error deleting item:", err);
      alert('Failed to resolve item');
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchMyItems();
  }, []);

  return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="min-h-screen transition-colors duration-200">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">My Dashboard</h1>
            <p className="text-gray-500 font-medium">Manage and track your reported items</p>
          </div>
          <Link to="/report-item" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
            <Package size={20} /> Report New Item
          </Link>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map(i => <div key={i} className="h-32 rounded-3xl bg-gray-200 dark:bg-gray-800 animate-pulse"></div>)}
          </div>
        ) : myItems.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
            <AlertCircle className="mx-auto mb-4 text-gray-300" size={64} />
            <p className="text-gray-500 font-bold text-xl">You haven't reported any items yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {myItems.map((item) => (
              <div 
                key={item._id} 
                className={`p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] border flex flex-col md:flex-row gap-5 sm:gap-6 items-center transition-all ${
                  isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
                }`}
              >
                {/* Small Preview Image */}
                <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                  {item.images && item.images.length > 0 ? (
                    <img src={item.images[0].startsWith('http') ? item.images[0] : `${BASE_URL}${item.images[0]}`} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-300"><Package size={32} /></div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      item.itemStatus === 'lost' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {item.itemStatus}
                    </span>
                    {item.isResolved && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-100 text-blue-600">
                        Resolved
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{item.itemName}</h3>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400 font-bold">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {item.location}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                  <Link 
                    to={`/items/${item._id}`} 
                    className="p-3 bg-gray-800 dark:bg-gray-700 text-white hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white rounded-xl transition-colors flex items-center justify-center"
                  >
                    <ExternalLink size={20} />
                  </Link>
                  {!item.isResolved && (
                    <button 
                      onClick={() => handleFoundIt(item._id)}
                      disabled={deleting === item._id}
                      className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md disabled:cursor-not-allowed"
                    >
                      <CheckCircle size={18} /> {deleting === item._id ? 'Resolving...' : 'Found it!'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;