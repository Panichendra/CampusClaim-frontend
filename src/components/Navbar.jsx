import React, { useEffect, useRef, useState } from 'react';
import { Search, Moon, Sun, LayoutDashboard, UserCircle2 } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { useTheme } from '../context/ThemeContext';
import api from '../api/axios';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const { isDark, toggleDarkMode } = useDarkMode();
  const { switchTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleThemeToggle = () => {
    const nextIsDark = !isDark;
    toggleDarkMode();
    switchTheme(nextIsDark ? 'dark' : 'white');
  };

  const fetchProfileData = async () => {
    if (!token) return;
    try {
      setProfileLoading(true);
      const [userRes, myItemsRes] = await Promise.all([
        api.get('/auth/me'),
        api.get('/items/myitems'),
      ]);

      const myItems = myItemsRes.data || [];
      const totalReported = myItems.length;
      const activeReported = myItems.filter((item) => !item.isResolved).length;
      const resolvedItems = totalReported - activeReported;

      setProfileData({
        name: userRes.data?.name || 'User',
        email: userRes.data?.email || 'No email',
        totalReported,
        activeReported,
        resolvedItems,
      });
    } catch (error) {
      console.error('Error fetching profile data:', error);
      setProfileData(null);
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfileData();
    }
  }, [token]);

  useEffect(() => {
    const handleProfileStatsUpdated = () => {
      if (token) {
        fetchProfileData();
      }
    };

    window.addEventListener('profile-stats-updated', handleProfileStatsUpdated);
    return () => window.removeEventListener('profile-stats-updated', handleProfileStatsUpdated);
  }, [token]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showProfileMenu && profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfileMenu]);

  const navStyle = {
    background: isDark ? '#1f2937' : 'linear-gradient(to right, #ffffff, #eff6ff, #dbeafe)',
    borderBottomColor: isDark ? '#374151' : '#bfdbfe',
    color: isDark ? '#f9fafb' : '#111827',
  };

  const linkStyle = {
    color: isDark ? '#d1d5db' : '#4b5563',
  };

  const activeLinkStyle = {
    color: isDark ? '#f9fafb' : '#111827',
  };

  const toggleBtnStyle = {
    backgroundColor: isDark ? '#374151' : '#f3f4f6',
  };

  return (
    <nav 
      style={navStyle}
      className="border-b shadow-sm transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-1.5 sm:gap-2 font-bold text-base sm:text-xl hover:text-blue-600 transition-colors"
          style={{ color: isDark ? '#f9fafb' : '#111827' }}
        >
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-1.5 sm:p-2 rounded-lg shadow-md">
            <Search className="text-white w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span>CampusClaim</span>
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink 
            to="/browse" 
            className={({ isActive }) =>
              `transition-colors hover:text-gray-900 ${
                isActive ? 'font-bold underline underline-offset-4' : 'font-medium'
              }`
            }
            style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
          >
            Browse Items
          </NavLink>
          <NavLink 
            to={token ? "/report-item" : "/register"} 
            className={({ isActive }) =>
              `transition-colors hover:text-gray-900 ${
                isActive ? 'font-bold underline underline-offset-4' : 'font-medium'
              }`
            }
            style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
          >
            Report Item
          </NavLink>
          {token && (
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) =>
                `transition-colors hover:text-gray-900 flex items-center gap-1 ${
                  isActive ? 'font-bold underline underline-offset-4' : 'font-medium'
                }`
              }
              style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
            >
              <LayoutDashboard size={18} />
              My Dashboard
            </NavLink>
          )}
        </div>

        {/* Right Section - Dark Mode Toggle & Auth */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={handleThemeToggle}
            style={toggleBtnStyle}
            className="p-1.5 sm:p-2 rounded-lg hover:opacity-75 transition-opacity"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
            )}
          </button>

          {token && (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  const willOpen = !showProfileMenu;
                  setShowProfileMenu(willOpen);
                  if (willOpen) {
                    fetchProfileData();
                  }
                }}
                style={toggleBtnStyle}
                className="p-1.5 sm:p-2 rounded-lg hover:opacity-75 transition-opacity"
                aria-label="Profile details"
                title="Profile details"
              >
                <UserCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </button>

              {showProfileMenu && (
                <div
                  style={{
                    background: isDark ? '#1f2937' : '#ffffff',
                    borderColor: isDark ? '#374151' : '#e5e7eb',
                  }}
                  className="absolute right-0 mt-2 w-64 sm:w-72 rounded-xl border shadow-lg z-50 p-3 sm:p-4"
                >
                  {profileLoading ? (
                    <p style={{ color: isDark ? '#d1d5db' : '#4b5563' }} className="text-sm font-medium">Loading profile...</p>
                  ) : profileData ? (
                    <div className="space-y-3">
                      <div className="pb-3 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                        <p style={{ color: isDark ? '#f9fafb' : '#111827' }} className="font-bold text-sm">{profileData.name}</p>
                        <p style={{ color: isDark ? '#9ca3af' : '#6b7280' }} className="text-xs break-all">{profileData.email}</p>
                      </div>

                      <div className="grid grid-cols-1 gap-2 text-sm">
                        <div className="flex justify-between" style={{ color: isDark ? '#d1d5db' : '#374151' }}>
                          <span>Total reported</span>
                          <span className="font-bold">{profileData.totalReported}</span>
                        </div>
                        <div className="flex justify-between" style={{ color: isDark ? '#d1d5db' : '#374151' }}>
                          <span>Currently reported</span>
                          <span className="font-bold">{profileData.activeReported}</span>
                        </div>
                        <div className="flex justify-between" style={{ color: isDark ? '#d1d5db' : '#374151' }}>
                          <span>Resolved items</span>
                          <span className="font-bold">{profileData.resolvedItems}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                        <button
                          onClick={handleLogout}
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
                        >
                          Log Out
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p style={{ color: isDark ? '#fca5a5' : '#dc2626' }} className="text-sm font-medium">Unable to load profile details.</p>
                      <div className="pt-2 border-t" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                        <button
                          onClick={handleLogout}
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
                        >
                          Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Auth Buttons */}
          {!token ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link 
                to="/login" 
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold px-3 sm:px-6 py-1.5 sm:py-2 rounded-lg transition-colors text-xs sm:text-base"
              >
                Log In
              </Link>
              <Link 
                to="/register" 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 sm:px-6 py-1.5 sm:py-2 rounded-lg transition-colors shadow-md hover:shadow-lg text-xs sm:text-base"
              >
                Sign Up
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
