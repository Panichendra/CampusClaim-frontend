import React, { useState } from 'react';
import { User, Mail, Lock, ShieldCheck, Search } from 'lucide-react';
import api from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useDarkMode } from '../context/DarkModeContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isDark } = useDarkMode();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // 1. Basic Validation
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    setLoading(true);

    try {
      // 2. API Call to your Express Backend
      const res = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      
      // 3. Store the Token and Redirect
      localStorage.setItem('token', res.data.token);
      toast.success('Registration successful!');
      navigate('/login'); 
    } catch (err) {
      // 4. Handle Backend Errors (like "User already exists" or "Not a SASTRA email")
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: isDark ? '#111827' : 'linear-gradient(to bottom, #ffffff, #f0f9ff)', color: isDark ? '#f9fafb' : '#111827' }} className="min-h-screen flex flex-col transition-colors duration-200">
      <Navbar />
      <div style={{ background: isDark ? 'linear-gradient(to bottom right, #111827, #1f2937, #111827)' : 'linear-gradient(to bottom right, #e0f2fe, #dbeafe, #bfdbfe)' }} className="flex-1 flex items-center justify-center px-4 py-6 sm:p-4 transition-colors duration-200">
      <div style={{ background: isDark ? '#1f2937' : 'linear-gradient(to bottom right, #ffffff, #eff6ff, #dbeafe)', borderColor: isDark ? '#374151' : '#bfdbfe' }} className="w-full max-w-md rounded-2xl shadow-xl border p-6 sm:p-8 transition-colors duration-200">
        
        {/* Campus Identity Icon */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2.5 sm:p-3 rounded-xl shadow-lg shadow-blue-200 dark:shadow-blue-900">
            <Search className="text-white w-6 h-6 sm:w-8 sm:h-8" />
          </div>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <h1 style={{ color: isDark ? '#f9fafb' : '#111827' }} className="text-xl sm:text-2xl font-bold tracking-tight">Create your account</h1>
          <p style={{ color: isDark ? '#d1d5db' : '#6b7280' }} className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-medium">Use your college email to join CampusClaim</p>
        </div>

        {error && (
          <div style={{ backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(254, 242, 242, 1)', borderColor: isDark ? '#991b1b' : '#fecaca', color: isDark ? '#fca5a5' : '#dc2626' }} className="mb-4 sm:mb-6 p-2.5 sm:p-3 border text-xs sm:text-sm rounded-lg text-center font-medium animate-pulse transition-colors duration-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <label style={{ color: isDark ? '#9ca3af' : '#4b5563' }} className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-1.5 ml-1">Full Name</label>
            <div className="relative group">
              <span style={{ color: isDark ? '#6b7280' : '#9ca3af' }} className="absolute inset-y-0 left-0 pl-3 sm:pl-3.5 flex items-center group-focus-within:text-blue-600 transition-colors">
                <User size={16} className="sm:w-[18px] sm:h-[18px]" />
              </span>
              <input
                type="text"
                name="name"
                required
                style={{ background: isDark ? '#111827' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderColor: isDark ? '#374151' : '#bfdbfe', color: isDark ? '#f9fafb' : '#111827' }}
                className="block w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 text-sm"
                placeholder="Your full name"
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label style={{ color: isDark ? '#9ca3af' : '#4b5563' }} className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-1.5 ml-1">College Email</label>
            <div className="relative group">
              <span style={{ color: isDark ? '#6b7280' : '#9ca3af' }} className="absolute inset-y-0 left-0 pl-3 sm:pl-3.5 flex items-center group-focus-within:text-blue-600 transition-colors">
                <Mail size={16} className="sm:w-[18px] sm:h-[18px]" />
              </span>
              <input
                type="email"
                name="email"
                required
                style={{ background: isDark ? '#111827' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderColor: isDark ? '#374151' : '#bfdbfe', color: isDark ? '#f9fafb' : '#111827' }}
                className="block w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 text-sm"
                placeholder="you@sastra.ac.in"
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label style={{ color: isDark ? '#9ca3af' : '#4b5563' }} className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-1.5 ml-1">Password</label>
            <div className="relative group">
              <span style={{ color: isDark ? '#6b7280' : '#9ca3af' }} className="absolute inset-y-0 left-0 pl-3 sm:pl-3.5 flex items-center group-focus-within:text-blue-600 transition-colors">
                <Lock size={16} className="sm:w-[18px] sm:h-[18px]" />
              </span>
              <input
                type="password"
                name="password"
                required
                style={{ background: isDark ? '#111827' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderColor: isDark ? '#374151' : '#bfdbfe', color: isDark ? '#f9fafb' : '#111827' }}
                className="block w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 text-sm"
                placeholder="Min. 6 characters"
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label style={{ color: isDark ? '#9ca3af' : '#4b5563' }} className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-1.5 ml-1">Confirm Password</label>
            <div className="relative group">
              <span style={{ color: isDark ? '#6b7280' : '#9ca3af' }} className="absolute inset-y-0 left-0 pl-3 sm:pl-3.5 flex items-center group-focus-within:text-blue-600 transition-colors">
                <ShieldCheck size={16} className="sm:w-[18px] sm:h-[18px]" />
              </span>
              <input
                type="password"
                name="confirmPassword"
                required
                style={{ background: isDark ? '#111827' : 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderColor: isDark ? '#374151' : '#bfdbfe', color: isDark ? '#f9fafb' : '#111827' }}
                className="block w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all placeholder:text-gray-400 text-sm"
                placeholder="Repeat your password"
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-500 text-white font-bold py-3 sm:py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] mt-3 sm:mt-4 text-sm sm:text-base"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ color: isDark ? '#d1d5db' : '#6b7280' }} className="mt-6 sm:mt-8 text-center text-xs sm:text-sm font-medium transition-colors duration-200">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
      </div>
    </div>
  );
};

export default Register;