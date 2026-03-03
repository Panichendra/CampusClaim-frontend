import React, { useEffect, useRef, useState } from 'react';
import { Search, Moon, Sun, LayoutDashboard, UserCircle2, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';
import { useTheme } from '../context/ThemeContext';
import api from '../api/axios';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const { isDark, toggleDarkMode } = useDarkMode();
  const { switchTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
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

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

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
          <div className="bg-linear-to-br from-blue-600 to-blue-700 p-1.5 sm:p-2 rounded-lg shadow-md">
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
            <div className="hidden sm:flex items-center gap-2 sm:gap-3">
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

          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            style={toggleBtnStyle}
            className="md:hidden p-1.5 sm:p-2 rounded-lg hover:opacity-75 transition-opacity"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            title={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: isDark ? '#f9fafb' : '#111827' }} />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: isDark ? '#f9fafb' : '#111827' }} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="md:hidden border-t px-3 pb-3"
          style={{ borderTopColor: isDark ? '#374151' : '#bfdbfe' }}
        >
          <div className="pt-3 flex flex-col gap-2">
            <NavLink
              to="/browse"
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg font-medium transition-colors ${isActive ? 'font-bold' : ''}`
              }
              style={({ isActive }) => ({
                ...(isActive ? activeLinkStyle : linkStyle),
                backgroundColor: isDark
                  ? isActive ? '#111827' : 'transparent'
                  : isActive ? '#eff6ff' : 'transparent',
              })}
            >
              Browse Items
            </NavLink>

            <NavLink
              to={token ? '/report-item' : '/register'}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg font-medium transition-colors ${isActive ? 'font-bold' : ''}`
              }
              style={({ isActive }) => ({
                ...(isActive ? activeLinkStyle : linkStyle),
                backgroundColor: isDark
                  ? isActive ? '#111827' : 'transparent'
                  : isActive ? '#eff6ff' : 'transparent',
              })}
            >
              Report Item
            </NavLink>

            {token && (
              <NavLink
                to="/dashboard"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${isActive ? 'font-bold' : ''}`
                }
                style={({ isActive }) => ({
                  ...(isActive ? activeLinkStyle : linkStyle),
                  backgroundColor: isDark
                    ? isActive ? '#111827' : 'transparent'
                    : isActive ? '#eff6ff' : 'transparent',
                })}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>
            )}

            {!token ? (
              <div className="pt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="border-2 border-blue-600 text-blue-600 text-center font-semibold px-3 py-2 rounded-lg transition-colors text-sm"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold px-3 py-2 rounded-lg transition-colors text-sm"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="mt-2 w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
